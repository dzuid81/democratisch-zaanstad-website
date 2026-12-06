import crypto from "node:crypto";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

interface SanityWebhookPayload {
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
  const headerSecret = request.headers.get("x-revalidate-secret")?.trim();
  if (headerSecret) return headerSecret;

  const auth = request.headers.get("authorization")?.trim();
  if (auth && auth.toLowerCase().startsWith("bearer ")) {
    return auth.slice(7).trim();
  }
  return "";
}

/**
 * Webhook-endpoint voor directe publicatie vanuit Sanity CMS.
 * Configureer in Sanity (API -> Webhooks) een POST-webhook naar /api/revalidate met header:
 *   x-revalidate-secret: <SANITY_REVALIDATE_SECRET>
 * Zodra een redacteur in /studio een bericht publiceert of wijzigt worden de juiste pagina's direct ververst.
 */
export async function POST(request: Request) {
  const expectedSecret = process.env.SANITY_REVALIDATE_SECRET?.trim();
  if (!expectedSecret) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "SANITY_REVALIDATE_SECRET is nog niet ingesteld in de omgeving.",
      },
      { status: 503 }
    );
  }

  const providedSecret = extractSecret(request);
  if (!providedSecret || !constantTimeMatch(providedSecret, expectedSecret)) {
    return NextResponse.json(
      { ok: false, error: "Ongeldige of ontbrekende revalidatie-sleutel." },
      { status: 401 }
    );
  }

  let body: SanityWebhookPayload = {};
  try {
    body = (await request.json()) as SanityWebhookPayload;
  } catch {
    // Lege body is toegestaan: ververs dan alle hoofdroutes
  }

  const docType = body._type || "all";
  const slug =
    typeof body.slug === "string"
      ? body.slug
      : typeof body.slug?.current === "string"
        ? body.slug.current
        : undefined;

  const revalidated = new Set<string>();
  const touch = (path: string, type?: "layout" | "page") => {
    revalidatePath(path, type);
    revalidated.add(path);
    if (path !== "/sitemap.xml") {
      const nlPath = path === "/" ? "/nl" : `/nl${path}`;
      const enPath = path === "/" ? "/en" : `/en${path}`;
      revalidatePath(nlPath, type);
      revalidatePath(enPath, type);
      revalidated.add(enPath);
    }
  };

  switch (docType) {
    case "nieuwsbericht":
      touch("/");
      touch("/nieuws");
      touch("/zoeken");
      touch("/sitemap.xml");
      if (slug) {
        touch(`/nieuws/${slug}`);
      } else {
        touch("/[locale]/nieuws/[slug]", "page");
      }
      break;

    case "standpunt":
    case "kernStandpunt":
      touch("/");
      touch("/standpunten");
      touch("/zoeken");
      touch("/sitemap.xml");
      break;

    case "lid":
      touch("/");
      touch("/onze-mensen");
      touch("/zoeken");
      touch("/sitemap.xml");
      if (slug) {
        touch(`/onze-mensen/${slug}`);
      } else {
        touch("/[locale]/onze-mensen/[slug]", "page");
      }
      break;

    case "faq":
      touch("/contact");
      break;

    case "siteInstellingen":
      touch("/", "layout");
      touch("/sitemap.xml");
      break;

    default:
      touch("/", "layout");
      touch("/nieuws");
      touch("/standpunten");
      touch("/onze-mensen");
      touch("/contact");
      touch("/word-lid");
      touch("/zoeken");
      touch("/sitemap.xml");
      break;
  }

  return NextResponse.json({
    ok: true,
    type: docType,
    revalidated: Array.from(revalidated),
    timestamp: new Date().toISOString(),
  });
}
