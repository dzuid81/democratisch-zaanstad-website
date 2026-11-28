export const CLUBCOLLECT_DEFAULT_API_URL =
  "https://app.clubcollect.com/api/v2/invoices";

export const CONTRIBUTIE_BEDRAG_CENTS = 3000;
export const CONTRIBUTIE_BEDRAG_LABEL = "€ 30,00";

export type GeslachtOptie = "man" | "vrouw" | "onbekend";
export type BetaalMethode = "ideal" | "incasso";

export interface LidAanmeldingPayload {
  aanhef?: string;
  voorletters?: string;
  voornaam?: string;
  tussenvoegsel?: string;
  achternaam: string;
  geslacht: GeslachtOptie;
  geboortedatum?: string;
  email: string;
  telefoon?: string;
  straat: string;
  huisnummer: string;
  toevoeging?: string;
  postcode: string;
  woonplaats: string;
  land: string;
  betaalmethode: BetaalMethode;
  iban?: string;
  rekeninghouder?: string;
}

export interface ClubCollectResult {
  delivered: boolean;
  mode: "clubcollect" | "preview";
  externalInvoiceNumber: string;
  clubCollectId?: string;
}

/**
 * Normaliseert een IBAN (zonder spaties, hoofdletters) en controleert het ISO 7064 mod-97 controlegetal.
 */
export function normalizeIban(input: string): string {
  return input.replace(/\s+/g, "").toUpperCase();
}

export function isValidIban(input: string): boolean {
  const iban = normalizeIban(input);
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(iban)) {
    return false;
  }
  if (iban.startsWith("NL") && iban.length !== 18) {
    return false;
  }

  // Verplaats de eerste 4 tekens naar het einde en zet letters om naar cijfers (A=10 .. Z=35)
  const rearranged = iban.slice(4) + iban.slice(0, 4);
  let remainder = 0;
  for (const ch of rearranged) {
    const value =
      ch >= "0" && ch <= "9" ? ch : String(ch.charCodeAt(0) - 55);
    for (const digit of value) {
      remainder = (remainder * 10 + Number(digit)) % 97;
    }
  }
  return remainder === 1;
}

export function maskIban(iban?: string): string {
  if (!iban) return "";
  const clean = normalizeIban(iban);
  if (clean.length <= 8) return "****";
  return `${clean.slice(0, 4)} **** **** ${clean.slice(-4)}`;
}

export function formatVolledigeNaam(payload: {
  aanhef?: string;
  voornaam?: string;
  voorletters?: string;
  tussenvoegsel?: string;
  achternaam: string;
}): string {
  return [
    payload.voornaam || payload.voorletters,
    payload.tussenvoegsel,
    payload.achternaam,
  ]
    .filter((part) => Boolean(part && part.trim()))
    .join(" ");
}

function mapGenderToClubCollect(
  geslacht: GeslachtOptie
): "male" | "female" | "unknown" {
  if (geslacht === "man") return "male";
  if (geslacht === "vrouw") return "female";
  return "unknown";
}

function generateExternalInvoiceNumber(): string {
  const now = new Date();
  const year = now.getFullYear();
  const stamp = now
    .toISOString()
    .replace(/[-:TZ.]/g, "")
    .slice(4, 14);
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `DZ-LID-${year}-${stamp}-${rand}`;
}

/**
 * Verstuurt een lidmaatschapsaanmelding naar de officiële ClubCollect API v2 (POST /api/v2/invoices).
 * Zodra CLUBCOLLECT_API_KEY en CLUBCOLLECT_IMPORT_ID zijn ingesteld in .env.local worden
 * aanmeldingen automatisch aangemaakt in ClubCollect; zonder sleutel draait deze veilig in preview-modus.
 */
export async function submitToClubCollect(
  payload: LidAanmeldingPayload
): Promise<ClubCollectResult> {
  const apiKey = process.env.CLUBCOLLECT_API_KEY?.trim();
  const importId = process.env.CLUBCOLLECT_IMPORT_ID?.trim();
  const apiUrl =
    process.env.CLUBCOLLECT_API_URL?.trim() || CLUBCOLLECT_DEFAULT_API_URL;
  const externalInvoiceNumber = generateExternalInvoiceNumber();
  const currentYear = new Date().getFullYear();

  const normalizedIban =
    payload.betaalmethode === "incasso" && payload.iban
      ? normalizeIban(payload.iban)
      : undefined;

  if (!apiKey || !importId) {
    console.info("[ClubCollect — preview-modus (geen API-sleutel geconfigureerd)]", {
      externalInvoiceNumber,
      naam: formatVolledigeNaam(payload),
      email: payload.email,
      woonplaats: payload.woonplaats,
      betaalmethode: payload.betaalmethode,
      iban: normalizedIban ? maskIban(normalizedIban) : undefined,
      bedrag: CONTRIBUTIE_BEDRAG_LABEL,
    });

    return {
      delivered: false,
      mode: "preview",
      externalInvoiceNumber,
    };
  }

  const customerName: Record<string, string> = {
    last_name: payload.achternaam,
  };
  if (payload.aanhef) customerName.prefix = payload.aanhef;
  if (payload.voornaam) {
    customerName.first_name = payload.voornaam;
  } else if (payload.voorletters) {
    customerName.first_name = payload.voorletters;
  }
  if (payload.tussenvoegsel) customerName.infix = payload.tussenvoegsel;

  const customerAddress: Record<string, string> = {
    address1: payload.straat,
    house_number: payload.huisnummer,
    zipcode: payload.postcode.replace(/\s+/g, "").toUpperCase(),
    city: payload.woonplaats,
    country_code: payload.land || "NL",
  };
  if (payload.toevoeging) {
    customerAddress.house_number_extension = payload.toevoeging;
  }

  const customer: Record<string, unknown> = {
    name: customerName,
    gender: mapGenderToClubCollect(payload.geslacht),
    address: customerAddress,
    email: {
      email_address: payload.email,
    },
  };

  if (payload.geboortedatum) {
    customer.date_of_birth = payload.geboortedatum;
  }
  if (payload.telefoon) {
    customer.phone = {
      phone_number: payload.telefoon,
      country_code: payload.land || "NL",
    };
  }

  const requestBody: Record<string, unknown> = {
    import_id: importId,
    external_invoice_number: externalInvoiceNumber,
    reference: `Contributie Democratisch Zaanstad ${currentYear}`,
    locale: "nl",
    amount_total_cents: CONTRIBUTIE_BEDRAG_CENTS,
    customer,
    invoice_lines: [
      {
        amount_cents: CONTRIBUTIE_BEDRAG_CENTS,
        description: `Contributie Democratisch Zaanstad (${currentYear})`,
      },
    ],
  };

  if (normalizedIban) {
    requestBody.direct_debit_iban = normalizedIban;
  }

  const response = await fetch(apiUrl, {
    method: "POST",
    headers: {
      Authorization: `ApiKey ${apiKey}`,
      "Content-Type": "application/json",
      Accept: "application/json",
      "User-Agent": "DemocratischZaanstad-Website/1.0",
    },
    body: JSON.stringify(requestBody),
    signal: AbortSignal.timeout(15000),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => response.statusText);
    throw new Error(
      `ClubCollect API fout (${response.status}): ${errText.slice(0, 300)}`
    );
  }

  let clubCollectId: string | undefined;
  try {
    const json = (await response.json()) as { id?: string; invoice?: { id?: string } };
    clubCollectId = json.id || json.invoice?.id;
  } catch {
    // Geen JSON-body bij 201/204 is geen probleem
  }

  return {
    delivered: true,
    mode: "clubcollect",
    externalInvoiceNumber,
    clubCollectId,
  };
}
