import crypto from "node:crypto";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import {
  buildEnglishPatch,
  computeNlSourceHash,
  extractTranslatableBag,
  isTranslatableType,
  translateBagWithGemini,
  type SanitySourceDoc,
} from "@/lib/translator";
import { apiVersion, dataset, projectId } from "@/sanity/env";

interface WebhookBody {
  _id?: string;
  _type?: string;
  slug?: string | { current?: string };
}

function constantTimeMatch(provided: string, expected: string): boolean {
  const a = Buffer.from(provided, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function extractSecret(request: Request): string {
  const headerSecret = request.headers.get("x-translate-secret")?.trim();
  if (headerSecret) return headerSecret;
  const auth = request.headers.get("authorization")?.trim();
  if (auth && auth.toLowerCase().startsWith("bearer ")) {
    return auth.slice(7).trim();
  }
  return "";
}

function revalidateForDoc(docType: string, slug?: string): string[] {
  const touched = new Set<string>();
  const touchBoth = (path: string, type?: "layout" | "page") => {
    const nlPath = path === "/" ? "/nl" : `/nl${path}`;
    const enPath = path === "/" ? "/en" : `/en${path}`;
    revalidatePath(path, type);
    revalidatePath(nlPath, type);
    revalidatePath(enPath, type);
    touched.add(path);
    touched.add(enPath);
  };

  switch (docType) {
    case "nieuwsbericht":
      touchBoth("/");
      touchBoth("/nieuws");
      touchBoth("/zoeken");
      revalidatePath("/sitemap.xml");
      if (slug) {
        touchBoth(`/nieuws/${slug}`);
      }
      break;
    case "standpunt":
    case "kernStandpunt":
      touchBoth("/");
      touchBoth("/standpunten");
      touchBoth("/zoeken");
      break;
    case "lid":
      touchBoth("/");
      touchBoth("/onze-mensen");
      touchBoth("/zoeken");
      revalidatePath("/sitemap.xml");
      if (slug) {
        touchBoth(`/onze-mensen/${slug}`);
      }
      break;
    case "faq":
      touchBoth("/contact");
      break;
    case "siteInstellingen":
      revalidatePath("/nl", "layout");
      revalidatePath("/en", "layout");
      touched.add("/nl (layout)");
      touched.add("/en (layout)");
      break;
  }

  return Array.from(touched);
}

/**
 * Beveiligde Sanity-webhook voor automatische NL -> EN vertaling via Gemini API.
 * Configureer in Sanity (vfzrhwus -> API -> Webhooks):
 * - URL: https://<domein>/api/translate-sanity
 * - Trigger: Create, Update (alleen published documents)
 * - Header: x-translate-secret: <SANITY_TRANSLATE_WEBHOOK_SECRET>
 * - GROQ Filter (voorkomt onnodige aanroepen):
 *   _type in ["siteInstellingen","standpunt","kernStandpunt","lid","faq","nieuwsbericht"] && !(_id in path("drafts.**"))
 */
export async function POST(request: Request) {
  const expectedSecret = process.env.SANITY_TRANSLATE_WEBHOOK_SECRET?.trim();
  const sanityToken = process.env.SANITY_API_WRITE_TOKEN?.trim();
  const geminiKey = process.env.GEMINI_API_KEY?.trim();

  if (!expectedSecret || !sanityToken || !geminiKey) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Vertaal-webhook nog niet volledig geconfigureerd (controleer SANITY_TRANSLATE_WEBHOOK_SECRET, SANITY_API_WRITE_TOKEN en GEMINI_API_KEY).",
      },
      { status: 503 }
    );
  }

  const providedSecret = extractSecret(request);
  if (!providedSecret || !constantTimeMatch(providedSecret, expectedSecret)) {
    return NextResponse.json(
      { ok: false, error: "Ongeldige of ontbrekende webhook-sleutel." },
      { status: 401 }
    );
  }

  let body: WebhookBody;
  try {
    body = (await request.json()) as WebhookBody;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Ongeldige JSON-payload." },
      { status: 400 }
    );
  }

  const docId = typeof body._id === "string" ? body._id.trim() : "";
  const docType = typeof body._type === "string" ? body._type.trim() : "";

  if (!docId || docId.startsWith("drafts.") || !isTranslatableType(docType)) {
    return NextResponse.json({
      ok: true,
      skipped: true,
      reason: "Geen gepubliceerd vertaalbaar documenttype.",
    });
  }

  // Haal het actuele gepubliceerde document rechtstreeks op uit Sanity (zonder CDN-cache)
  const query = encodeURIComponent(`*[_id == $id][0]`);
  const idParam = encodeURIComponent(JSON.stringify(docId));
  const fetchUrl = `https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}?query=${query}&$id=${idParam}`;

  const docRes = await fetch(fetchUrl, {
    headers: { Authorization: `Bearer ${sanityToken}` },
    cache: "no-store",
  });
  if (!docRes.ok) {
    return NextResponse.json(
      { ok: false, error: `Kon document niet ophalen uit Sanity (${docRes.status}).` },
      { status: 502 }
    );
  }

  const docJson = (await docRes.json()) as { result?: SanitySourceDoc | null };
  const doc = docJson.result;
  if (!doc) {
    return NextResponse.json({
      ok: true,
      skipped: true,
      reason: "Document bestaat niet (meer) in published dataset.",
    });
  }

  // Anti-loop controle: vergelijk SHA-256 hash over uitsluitend de Nederlandse bronvelden
  const currentHash = computeNlSourceHash(doc);
  if (doc.nlSourceHash && doc.nlSourceHash === currentHash) {
    return NextResponse.json({
      ok: true,
      skipped: true,
      reason: "Nederlandse brontekst ongewijzigd (anti-loop hash match).",
      id: docId,
    });
  }

  const bag = extractTranslatableBag(doc);
  if (Object.keys(bag).length === 0) {
    return NextResponse.json({
      ok: true,
      skipped: true,
      reason: "Geen vertaalbare tekstvelden gevonden.",
      id: docId,
    });
  }

  try {
    const translated = await translateBagWithGemini(bag, { apiKey: geminiKey });
    const patchFields = buildEnglishPatch(doc, translated, currentHash);

    const mutateUrl = `https://${projectId}.api.sanity.io/v${apiVersion}/data/mutate/${dataset}`;
    const mutateRes = await fetch(mutateUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${sanityToken}`,
      },
      body: JSON.stringify({
        mutations: [
          {
            patch: {
              id: docId,
              set: patchFields,
            },
          },
        ],
      }),
    });

    if (!mutateRes.ok) {
      const errText = await mutateRes.text().catch(() => mutateRes.statusText);
      throw new Error(`Sanity patch mislukt (${mutateRes.status}): ${errText}`);
    }

    const mutateJson = (await mutateRes.json()) as { transactionId?: string };
    const slug =
      doc.slug?.current ||
      (typeof body.slug === "string" ? body.slug : body.slug?.current);
    const revalidated = revalidateForDoc(doc._type, slug);

    return NextResponse.json({
      ok: true,
      translated: true,
      id: docId,
      type: doc._type,
      fieldsTranslated: Object.keys(bag).length,
      transactionId: mutateJson.transactionId,
      revalidated,
    });
  } catch (error) {
    console.error("[/api/translate-sanity] Vertaalfout:", error);
    return NextResponse.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : "Onbekende vertaalfout.",
      },
      { status: 502 }
    );
  }
}
