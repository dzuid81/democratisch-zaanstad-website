import { NextResponse } from "next/server";
import {
  CONTRIBUTIE_BEDRAG_LABEL,
  formatVolledigeNaam,
  isValidIban,
  maskIban,
  normalizeIban,
  submitToClubCollect,
  type BetaalMethode,
  type GeslachtOptie,
  type LidAanmeldingPayload,
} from "@/lib/clubcollect";
import { sendContactEmail, sendUserConfirmationEmail } from "@/lib/mailer";
import { checkRateLimit } from "@/lib/rateLimit";
import { isLocale, localizePath, type Locale } from "@/i18n/config";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NL_POSTCODE_REGEX = /^[1-9]\d{3}\s?[A-Za-z]{2}$/;
const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

function cleanString(value: unknown, maxLen = 120): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

function isChecked(value: unknown): boolean {
  if (typeof value === "boolean") return value;
  if (typeof value !== "string") return false;
  const v = value.trim().toLowerCase();
  return v === "on" || v === "true" || v === "1" || v === "ja";
}

function buildRedirectResponse(
  locale: Locale,
  params: Record<string, string | undefined>
): Response {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v) sp.set(k, v);
  }
  const basePath = localizePath("/word-lid", locale);
  const location = `${basePath}?${sp.toString()}#aanmelden`;
  return new Response(null, {
    status: 303,
    headers: {
      Location: location,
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
  let locale: Locale = "nl";

  try {
    const parsed = await parseRequestBody(request);
    wantsJson = parsed.wantsJson;
    const body = parsed.data;

    const rawLocale = cleanString(body.locale, 10).toLowerCase();
    if (isLocale(rawLocale)) {
      locale = rawLocale;
    }
    const isEn = locale === "en";

    // Rate-limiting: max 5 aanmeldingen per IP per 10 minuten
    const rate = checkRateLimit(request, {
      bucket: "word-lid",
      limit: 5,
      windowMs: 10 * 60_000,
    });
    if (!rate.allowed) {
      const msg = isEn
        ? "Too many membership applications have been submitted from this address. Please try again in a few minutes."
        : "Er zijn in korte tijd te veel aanmeldingen vanaf dit adres verstuurd. Probeer het over enkele minuten opnieuw.";
      if (wantsJson) {
        return NextResponse.json(
          { ok: false, error: msg },
          {
            status: 429,
            headers: { "Retry-After": String(rate.retryAfterSeconds) },
          }
        );
      }
      return buildRedirectResponse(locale, { status: "error", fout: msg });
    }

    // Honeypot tegen spambots
    if (cleanString(body.website, 100).length > 0) {
      if (wantsJson) {
        return NextResponse.json({ ok: true, delivered: false });
      }
      return buildRedirectResponse(locale, { status: "ok" });
    }

    const aanhef = cleanString(body.aanhef, 30);
    const voorletters = cleanString(body.voorletters, 30);
    const voornaam = cleanString(body.voornaam, 80);
    const tussenvoegsel = cleanString(body.tussenvoegsel, 40);
    const achternaam = cleanString(body.achternaam, 120);
    const geslachtRaw = cleanString(body.geslacht, 30).toLowerCase();
    const geboortedatumRaw = cleanString(body.geboortedatum, 20);
    const email = cleanString(body.email, 200);
    const telefoon = cleanString(body.telefoon, 40);
    const straat = cleanString(body.straat, 120);
    const huisnummer = cleanString(body.huisnummer, 20);
    const toevoeging = cleanString(body.toevoeging, 20);
    const postcode = cleanString(body.postcode, 16).toUpperCase();
    const woonplaats = cleanString(body.woonplaats, 120);
    const land = cleanString(body.land, 10).toUpperCase() || "NL";
    const betaalmethodeRaw = cleanString(body.betaalmethode, 30).toLowerCase();
    const ibanRaw = cleanString(body.iban, 50);
    const rekeninghouder = cleanString(body.rekeninghouder, 120);
    const machtiging = isChecked(body.machtiging);
    const akkoord = isChecked(body.akkoord);

    const errors: Record<string, string> = {};

    if (achternaam.length < 2) {
      errors.achternaam = isEn
        ? "Please enter your last name."
        : "Vul je achternaam in.";
    }

    const geslacht: GeslachtOptie | null =
      geslachtRaw === "man" ||
      geslachtRaw === "vrouw" ||
      geslachtRaw === "onbekend"
        ? geslachtRaw
        : null;
    if (!geslacht) {
      errors.geslacht = isEn
        ? "Please select an option for gender."
        : "Selecteer een keuze bij geslacht.";
    }

    if (geboortedatumRaw && !ISO_DATE_REGEX.test(geboortedatumRaw)) {
      errors.geboortedatum = isEn
        ? "Please enter a valid date of birth."
        : "Vul een geldige geboortedatum in.";
    }

    if (!EMAIL_REGEX.test(email)) {
      errors.email = isEn
        ? "Please enter a valid email address."
        : "Vul een geldig e-mailadres in.";
    }

    if (straat.length < 2) {
      errors.straat = isEn
        ? "Please enter your street name."
        : "Vul je straatnaam in.";
    }

    if (huisnummer.length < 1) {
      errors.huisnummer = isEn
        ? "Please enter your house number."
        : "Vul je huisnummer in.";
    }

    if (land === "NL") {
      if (!NL_POSTCODE_REGEX.test(postcode)) {
        errors.postcode = isEn
          ? "Please enter a valid Dutch postal code (e.g. 1506 CB)."
          : "Vul een geldige Nederlandse postcode in (bijv. 1506 CB).";
      }
    } else if (postcode.length < 3) {
      errors.postcode = isEn
        ? "Please enter your postal code."
        : "Vul je postcode in.";
    }

    if (woonplaats.length < 2) {
      errors.woonplaats = isEn
        ? "Please enter your town or city."
        : "Vul je woonplaats in.";
    }

    const betaalmethode: BetaalMethode | null =
      betaalmethodeRaw === "ideal" || betaalmethodeRaw === "incasso"
        ? betaalmethodeRaw
        : null;
    if (!betaalmethode) {
      errors.betaalmethode = isEn
        ? "Please choose a payment method (iDEAL or SEPA direct debit)."
        : "Kies een betaalmethode (iDEAL of Automatische incasso).";
    }

    let normalizedIban: string | undefined;
    if (betaalmethode === "incasso") {
      if (!ibanRaw || !isValidIban(ibanRaw)) {
        errors.iban = isEn
          ? "Please enter a valid IBAN bank account number for SEPA direct debit (e.g. NL91 ABNA 0417 1643 00)."
          : "Vul een geldig IBAN-rekeningnummer in voor automatische incasso (bijv. NL91 ABNA 0417 1643 00).";
      } else {
        normalizedIban = normalizeIban(ibanRaw);
      }

      if (!machtiging) {
        errors.machtiging = isEn
          ? "Please tick the SEPA direct debit mandate box to pay by direct debit."
          : "Vink de SEPA-machtiging aan om per automatische incasso te betalen.";
      }
    }

    if (!akkoord) {
      errors.akkoord = isEn
        ? "Please consent to the processing of your membership details."
        : "Geef toestemming voor het verwerken van je lidmaatschapsgegevens.";
    }

    if (Object.keys(errors).length > 0 || !geslacht || !betaalmethode) {
      const firstError =
        Object.values(errors)[0] ||
        (isEn
          ? "Please check the required fields in the form."
          : "Controleer de verplichte velden in het formulier.");

      if (wantsJson) {
        return NextResponse.json(
          { ok: false, error: firstError, errors },
          { status: 400 }
        );
      }
      return buildRedirectResponse(locale, {
        status: "error",
        fout: firstError,
        betaalmethode: betaalmethodeRaw || undefined,
      });
    }

    const payload: LidAanmeldingPayload = {
      aanhef: aanhef || undefined,
      voorletters: voorletters || undefined,
      voornaam: voornaam || undefined,
      tussenvoegsel: tussenvoegsel || undefined,
      achternaam,
      geslacht,
      geboortedatum: geboortedatumRaw || undefined,
      email,
      telefoon: telefoon || undefined,
      straat,
      huisnummer,
      toevoeging: toevoeging || undefined,
      postcode,
      woonplaats,
      land,
      betaalmethode,
      iban: normalizedIban,
      rekeninghouder: rekeninghouder || undefined,
    };

    const clubCollectResult = await submitToClubCollect(payload);
    const volledigeNaam = formatVolledigeNaam(payload);

    // Stuur e-mailmelding naar het secretariaat en bevestigingsmail naar aanmelder (in NL of EN)
    if (process.env.RESEND_API_KEY || process.env.SMTP_HOST) {
      try {
        const adresRegel = [
          `${straat} ${huisnummer}${toevoeging ? ` ${toevoeging}` : ""}`,
          `${postcode} ${woonplaats}`,
          land,
        ].join(", ");

        const berichtRegels = [
          `Nieuwe lidmaatschapsaanmelding via de website (${CONTRIBUTIE_BEDRAG_LABEL} per kalenderjaar)`,
          `Referentie: ${clubCollectResult.externalInvoiceNumber}`,
          `ClubCollect-status: ${
            clubCollectResult.delivered
              ? `Verwerkt in ClubCollect${clubCollectResult.clubCollectId ? ` (ID: ${clubCollectResult.clubCollectId})` : ""}`
              : "Preview-modus (ClubCollect API-sleutel nog niet ingesteld)"
          }`,
          "",
          `Naam: ${[aanhef, volledigeNaam].filter(Boolean).join(" ")}`,
          voorletters ? `Voorletters: ${voorletters}` : "",
          `Geslacht: ${geslacht}`,
          geboortedatumRaw ? `Geboortedatum: ${geboortedatumRaw}` : "",
          `E-mail: ${email}`,
          telefoon ? `Telefoon: ${telefoon}` : "",
          `Adres: ${adresRegel}`,
          `Betaalmethode: ${
            betaalmethode === "incasso" ? "Automatische incasso (SEPA)" : "iDEAL"
          }`,
          normalizedIban ? `IBAN (gemaskeerd): ${maskIban(normalizedIban)}` : "",
          rekeninghouder ? `Rekeninghouder: ${rekeninghouder}` : "",
        ].filter(Boolean);

        await sendContactEmail({
          naam: volledigeNaam,
          email,
          onderwerp: `Nieuwe ledenaanmelding: ${volledigeNaam}`,
          bericht: berichtRegels.join("\n"),
          locale,
        });
      } catch (mailError) {
        console.error(
          "[/api/word-lid] Secretariaat-notificatie via e-mail mislukt:",
          mailError
        );
      }
    }

    try {
      await sendUserConfirmationEmail({
        to: email,
        naam: volledigeNaam,
        locale,
        kind: "word-lid",
        referentie: clubCollectResult.externalInvoiceNumber,
        betaalmethode,
      });
    } catch (confirmError) {
      console.error(
        "[/api/word-lid] Bevestigingsmail aan nieuw lid mislukt:",
        confirmError
      );
    }

    if (wantsJson) {
      return NextResponse.json({
        ok: true,
        delivered: clubCollectResult.delivered,
        mode: clubCollectResult.mode,
        externalInvoiceNumber: clubCollectResult.externalInvoiceNumber,
        clubCollectId: clubCollectResult.clubCollectId,
      });
    }

    return buildRedirectResponse(locale, {
      status: "ok",
      naam: volledigeNaam,
      betaalmethode,
      modus: clubCollectResult.mode,
      ref: clubCollectResult.externalInvoiceNumber,
    });
  } catch (error) {
    console.error("[/api/word-lid] Fout bij verwerken ledenaanmelding:", error);
    const message =
      locale === "en"
        ? "Something went wrong while processing your application. Please try again or use the direct ClubCollect link at the top right of the form."
        : "Er ging iets mis bij het verwerken van je aanmelding. Probeer het opnieuw of gebruik de directe ClubCollect-link rechtsboven in het formulier.";

    if (wantsJson) {
      return NextResponse.json({ ok: false, error: message }, { status: 502 });
    }
    return buildRedirectResponse(locale, {
      status: "error",
      fout: message,
    });
  }
}
