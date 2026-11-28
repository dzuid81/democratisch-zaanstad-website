import { NextResponse } from "next/server";
import { sendContactEmail } from "@/lib/mailer";
import { checkRateLimit } from "@/lib/rateLimit";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cleanString(value: unknown, maxLen = 200): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

function buildRedirectResponse(params: Record<string, string | undefined>): Response {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v) sp.set(k, v);
  }
  return new Response(null, {
    status: 303,
    headers: {
      Location: `/contact?${sp.toString()}#contactformulier`,
      "Cache-Control": "no-store",
    },
  });
}

async function parseRequestBody(
  request: Request
): Promise<{ data: Record<string, unknown>; wantsJson: boolean }> {
  const contentType = request.headers.get("content-type") || "";
  const accept = request.headers.get("accept") || "";
  const wantsJson =
    contentType.includes("application/json") ||
    accept.includes("application/json");

  if (contentType.includes("application/json")) {
    const json = (await request.json()) as Record<string, unknown>;
    return { data: json, wantsJson: true };
  }

  if (contentType.includes("application/x-www-form-urlencoded")) {
    const raw = await request.text();
    const params = new URLSearchParams(raw);
    const data: Record<string, unknown> = {};
    for (const [key, value] of params.entries()) {
      data[key] = value;
    }
    return { data, wantsJson };
  }

  const formData = await request.formData();
  const data: Record<string, unknown> = {};
  for (const [key, value] of formData.entries()) {
    if (typeof value === "string") {
      data[key] = value;
    }
  }
  return { data, wantsJson };
}

export async function POST(request: Request) {
  let wantsJson = false;

  try {
    const parsed = await parseRequestBody(request);
    wantsJson = parsed.wantsJson;
    const body = parsed.data;

    // Rate-limiting: max 5 berichten per IP per 10 minuten
    const rate = checkRateLimit(request, {
      bucket: "contact",
      limit: 5,
      windowMs: 10 * 60_000,
    });
    if (!rate.allowed) {
      const msg =
        "Je hebt in korte tijd te veel berichten verstuurd. Probeer het over enkele minuten opnieuw of mail rechtstreeks naar info@democratischzaanstad.nl.";
      if (wantsJson) {
        return NextResponse.json(
          { ok: false, error: msg },
          {
            status: 429,
            headers: { "Retry-After": String(rate.retryAfterSeconds) },
          }
        );
      }
      return buildRedirectResponse({ status: "error", fout: msg });
    }

    // Honeypot tegen geautomatiseerde spambots
    if (cleanString(body.website, 100).length > 0) {
      if (wantsJson) {
        return NextResponse.json({ ok: true, delivered: false });
      }
      return buildRedirectResponse({ status: "ok" });
    }

    const naam = cleanString(body.naam, 120);
    const email = cleanString(body.email, 200);
    const onderwerp = cleanString(body.onderwerp, 200);
    const bericht = cleanString(body.bericht, 5000);

    const errors: Record<string, string> = {};
    if (naam.length < 2) {
      errors.naam = "Vul je naam in (minimaal 2 tekens).";
    }
    if (!EMAIL_REGEX.test(email)) {
      errors.email = "Vul een geldig e-mailadres in.";
    }
    if (onderwerp.length < 3) {
      errors.onderwerp = "Geef kort aan waar je bericht over gaat.";
    }
    if (bericht.length < 10) {
      errors.bericht = "Schrijf een bericht van minimaal 10 tekens.";
    }

    if (Object.keys(errors).length > 0) {
      const firstError =
        Object.values(errors)[0] ||
        "Controleer de gemarkeerde velden in het formulier.";
      if (wantsJson) {
        return NextResponse.json(
          {
            ok: false,
            error: firstError,
            errors,
          },
          { status: 400 }
        );
      }
      return buildRedirectResponse({
        status: "error",
        fout: firstError,
      });
    }

    const result = await sendContactEmail({
      naam,
      email,
      onderwerp,
      bericht,
    });

    if (wantsJson) {
      return NextResponse.json({
        ok: true,
        delivered: result.delivered,
        provider: result.provider,
        recipient: result.recipient,
      });
    }

    return buildRedirectResponse({
      status: "ok",
      naam,
      aan: result.recipient,
      modus: result.provider,
    });
  } catch (error) {
    console.error("[/api/contact] Fout bij versturen contactformulier:", error);
    const msg =
      "Het versturen van je bericht is helaas niet gelukt. Probeer het later opnieuw of mail direct naar info@democratischzaanstad.nl.";
    if (wantsJson) {
      return NextResponse.json({ ok: false, error: msg }, { status: 502 });
    }
    return buildRedirectResponse({
      status: "error",
      fout: msg,
    });
  }
}
