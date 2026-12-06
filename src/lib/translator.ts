import crypto from "node:crypto";

export const TRANSLATABLE_TYPES = [
  "siteInstellingen",
  "standpunt",
  "kernStandpunt",
  "lid",
  "faq",
  "nieuwsbericht",
] as const;

export type TranslatableDocType = (typeof TRANSLATABLE_TYPES)[number];

export function isTranslatableType(value: string): value is TranslatableDocType {
  return (TRANSLATABLE_TYPES as readonly string[]).includes(value);
}

export const GEMINI_SYSTEM_INSTRUCTION = `You are the official Dutch-to-English translator for the local political party Democratisch Zaanstad in Zaanstad, the Netherlands.

STRICT RULES — FOLLOW EVERY SINGLE RULE WITHOUT EXCEPTION:
1. Style & tone: Clear, down-to-earth, accessible British/European English (CEFR B1 level), matching a pragmatic, resident-focused local political party. Avoid stiff bureaucratic jargon. Never add emojis.
2. Party name & proper nouns:
   - NEVER translate "Democratisch Zaanstad" (never write "Democratic Zaanstad" and never abbreviate to "DZ" in running prose).
   - Keep Dutch place names, villages, neighbourhoods, buildings and street names untranslated (e.g. Assendelft, Koog aan de Zaan, Krommenie, Westzaan, Wormerveer, Zaandam, Zaandijk, Zaanse Schans, Guisweg, Hembrugterrein, Stadhuisplein 100, Poelenburg, Villa Westerweide, De Slag, Plan Willis).
   - Keep people's names, email addresses and URLs strictly unchanged.
3. MANDATORY FIXED GLOSSARY (use these exact translations):
   - Gewoon Gezond Verstand -> Simply Common Sense
   - Gemeenteraad -> Municipal Council
   - College van B&W / College -> Municipal Executive
   - Stadhuis -> Town Hall
   - Fractie -> Council Group
   - Fractievoorzitter -> Council Group Leader
   - Lijsttrekker -> Lead Candidate
   - Raadslid -> Councillor
   - Duoraadslid / duo-raadslid -> Associate Councillor
   - Fractiemedewerker -> Council Group Support
   - Zaanstad Beraad -> Zaanstad Beraad (Council Committee)
   - Bestuur -> Party Board
   - Motie -> Motion
   - Amendement -> Amendment
   - Standpunt / standpunten -> position / positions (NEVER write "standpoint" or "standpoints")
   - Dorpen en wijken -> villages and neighbourhoods
4. JSON output format:
   - You receive a JSON object mapping string keys to Dutch text strings.
   - Return ONLY a valid JSON object with the EXACT same keys and their English translations as string values.
   - Preserve leading/trailing whitespace inside individual Portable Text span strings so inline links and bold words keep proper spacing.
   - Do not add, remove or rename any JSON key.`;

interface PortableSpan {
  _type?: string;
  text?: string;
  [key: string]: unknown;
}

interface PortableItem {
  _type?: string;
  children?: PortableSpan[];
  alt?: string;
  bijschrift?: string;
  [key: string]: unknown;
}

export interface SanitySourceDoc {
  _id: string;
  _type: TranslatableDocType;
  slug?: { current?: string };
  nlSourceHash?: string;
  // siteInstellingen
  slogan?: string;
  linkerBanner?: { titel?: string; tekst?: string; linkTekst?: string };
  rechterBanner?: { titel?: string; tekst?: string; linkTekst?: string };
  // standpunt
  thema?: string;
  korteSamenvatting?: string;
  uitgebreideTekst?: PortableItem[];
  kernpunten?: string[];
  quote?: string;
  // kernStandpunt
  samenvatting?: string;
  speerpunten?: string[];
  // lid
  portefeuille?: string;
  biografie?: PortableItem[];
  // faq
  vraag?: string;
  antwoord?: string;
  // nieuwsbericht
  titel?: string;
  afbeelding?: { alt?: string };
  inhoud?: PortableItem[];
}

function collectPortableText(
  blocks: PortableItem[] | undefined,
  prefix: string,
  bag: Record<string, string>
): void {
  if (!Array.isArray(blocks)) return;
  blocks.forEach((item, bi) => {
    if (!item || typeof item !== "object") return;
    if (item._type === "block" && Array.isArray(item.children)) {
      item.children.forEach((child, si) => {
        if (
          child &&
          child._type === "span" &&
          typeof child.text === "string" &&
          child.text.trim().length > 0
        ) {
          bag[`${prefix}_b${bi}_s${si}`] = child.text;
        }
      });
    } else if (item._type === "image") {
      if (typeof item.alt === "string" && item.alt.trim().length > 0) {
        bag[`${prefix}_b${bi}_alt`] = item.alt;
      }
      if (typeof item.bijschrift === "string" && item.bijschrift.trim().length > 0) {
        bag[`${prefix}_b${bi}_cap`] = item.bijschrift;
      }
    }
  });
}

function applyPortableText(
  blocks: PortableItem[] | undefined,
  prefix: string,
  translated: Record<string, string>
): PortableItem[] | undefined {
  if (!Array.isArray(blocks)) return undefined;
  const cloned = JSON.parse(JSON.stringify(blocks)) as PortableItem[];
  cloned.forEach((item, bi) => {
    if (!item || typeof item !== "object") return;
    if (item._type === "block" && Array.isArray(item.children)) {
      item.children.forEach((child, si) => {
        const key = `${prefix}_b${bi}_s${si}`;
        if (child && child._type === "span" && typeof translated[key] === "string") {
          child.text = translated[key];
        }
      });
    } else if (item._type === "image") {
      const altKey = `${prefix}_b${bi}_alt`;
      const capKey = `${prefix}_b${bi}_cap`;
      if (typeof translated[altKey] === "string") item.alt = translated[altKey];
      if (typeof translated[capKey] === "string") item.bijschrift = translated[capKey];
    }
  });
  return cloned;
}

/**
 * Extraheert alle vertaalbare Nederlandse velden voor een document als vlakke key->string map.
 */
export function extractTranslatableBag(doc: SanitySourceDoc): Record<string, string> {
  const bag: Record<string, string> = {};
  const add = (k: string, v?: string) => {
    if (typeof v === "string" && v.trim().length > 0) bag[k] = v;
  };

  switch (doc._type) {
    case "siteInstellingen":
      add("slogan", doc.slogan);
      add("linkerBanner_titel", doc.linkerBanner?.titel);
      add("linkerBanner_tekst", doc.linkerBanner?.tekst);
      add("linkerBanner_linkTekst", doc.linkerBanner?.linkTekst);
      add("rechterBanner_titel", doc.rechterBanner?.titel);
      add("rechterBanner_tekst", doc.rechterBanner?.tekst);
      add("rechterBanner_linkTekst", doc.rechterBanner?.linkTekst);
      break;

    case "standpunt":
      add("thema", doc.thema);
      add("korteSamenvatting", doc.korteSamenvatting);
      add("quote", doc.quote);
      (doc.kernpunten || []).forEach((p, i) => add(`kernpunten_${i}`, p));
      collectPortableText(doc.uitgebreideTekst, "uitgebreideTekst", bag);
      break;

    case "kernStandpunt":
      add("samenvatting", doc.samenvatting);
      (doc.speerpunten || []).forEach((p, i) => add(`speerpunten_${i}`, p));
      break;

    case "lid":
      add("portefeuille", doc.portefeuille);
      add("quote", doc.quote);
      collectPortableText(doc.biografie, "biografie", bag);
      break;

    case "faq":
      add("vraag", doc.vraag);
      add("antwoord", doc.antwoord);
      break;

    case "nieuwsbericht":
      add("titel", doc.titel);
      add("samenvatting", doc.samenvatting);
      add("afbeeldingAlt", doc.afbeelding?.alt);
      collectPortableText(doc.inhoud, "inhoud", bag);
      break;
  }

  return bag;
}

/**
 * Deterministische SHA-256 hash over uitsluitend de Nederlandse bronvelden.
 * Voorkomt webhook-lussen en onnodige Gemini-aanroepen.
 */
export function computeNlSourceHash(doc: SanitySourceDoc): string {
  const bag = extractTranslatableBag(doc);
  const sortedKeys = Object.keys(bag).sort();
  const canonical: Record<string, string> = {};
  for (const k of sortedKeys) canonical[k] = bag[k];
  return crypto
    .createHash("sha256")
    .update(`${doc._type}:${JSON.stringify(canonical)}`)
    .digest("hex");
}

/**
 * Vertaalt een vlakke key->string map naar Engels via de Gemini API met exponential backoff.
 */
export async function translateBagWithGemini(
  bag: Record<string, string>,
  options?: { apiKey?: string; model?: string }
): Promise<Record<string, string>> {
  const apiKey = options?.apiKey || process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY ontbreekt in de omgevingsvariabelen.");
  }

  const keys = Object.keys(bag);
  if (keys.length === 0) return {};

  const model =
    options?.model || process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash-lite";
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const payload = {
    systemInstruction: {
      parts: [{ text: GEMINI_SYSTEM_INSTRUCTION }],
    },
    contents: [
      {
        role: "user",
        parts: [
          {
            text: `Translate the values of this JSON object from Dutch to English. Keep every key identical:\n\n${JSON.stringify(
              bag
            )}`,
          },
        ],
      },
    ],
    generationConfig: {
      temperature: 0.2,
      responseMimeType: "application/json",
    },
  };

  let lastError: Error | null = null;
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.status === 429 || res.status === 503 || res.status === 500) {
        const waitMs = Math.min(20_000, 1500 * Math.pow(2, attempt));
        await new Promise((r) => setTimeout(r, waitMs));
        lastError = new Error(`Gemini API tijdelijke fout (${res.status})`);
        continue;
      }

      if (!res.ok) {
        const errBody = await res.text().catch(() => res.statusText);
        throw new Error(`Gemini API fout (${res.status}): ${errBody.slice(0, 400)}`);
      }

      const json = (await res.json()) as {
        candidates?: Array<{
          content?: { parts?: Array<{ text?: string }> };
        }>;
      };
      const rawText = json.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) {
        throw new Error("Gemini gaf een leeg antwoord terug.");
      }

      const parsed = JSON.parse(rawText) as Record<string, unknown>;
      const result: Record<string, string> = {};
      for (const k of keys) {
        result[k] = typeof parsed[k] === "string" ? (parsed[k] as string) : bag[k];
      }
      return result;
    } catch (err) {
      lastError = err instanceof Error ? err : new Error(String(err));
      if (attempt < 3) {
        await new Promise((r) => setTimeout(r, 1200 * (attempt + 1)));
      }
    }
  }

  throw lastError ?? new Error("Gemini-vertaling mislukt na meerdere pogingen.");
}

/**
 * Bouwt het Sanity patch-object met uitsluitend de *_en velden + nlSourceHash + enTranslatedAt.
 */
export function buildEnglishPatch(
  doc: SanitySourceDoc,
  translated: Record<string, string>,
  nlSourceHash: string
): Record<string, unknown> {
  const patch: Record<string, unknown> = {
    nlSourceHash,
    enTranslatedAt: new Date().toISOString(),
  };

  switch (doc._type) {
    case "siteInstellingen":
      if (translated.slogan) patch.slogan_en = translated.slogan;
      if (
        translated.linkerBanner_titel ||
        translated.linkerBanner_tekst ||
        translated.linkerBanner_linkTekst
      ) {
        patch.linkerBanner_en = {
          titel: translated.linkerBanner_titel || doc.linkerBanner?.titel,
          tekst: translated.linkerBanner_tekst || doc.linkerBanner?.tekst,
          linkTekst:
            translated.linkerBanner_linkTekst || doc.linkerBanner?.linkTekst,
        };
      }
      if (
        translated.rechterBanner_titel ||
        translated.rechterBanner_tekst ||
        translated.rechterBanner_linkTekst
      ) {
        patch.rechterBanner_en = {
          titel: translated.rechterBanner_titel || doc.rechterBanner?.titel,
          tekst: translated.rechterBanner_tekst || doc.rechterBanner?.tekst,
          linkTekst:
            translated.rechterBanner_linkTekst || doc.rechterBanner?.linkTekst,
        };
      }
      break;

    case "standpunt":
      if (translated.thema) patch.thema_en = translated.thema;
      if (translated.korteSamenvatting) {
        patch.korteSamenvatting_en = translated.korteSamenvatting;
      }
      if (translated.quote) patch.quote_en = translated.quote;
      if (Array.isArray(doc.kernpunten) && doc.kernpunten.length > 0) {
        patch.kernpunten_en = doc.kernpunten.map(
          (orig, i) => translated[`kernpunten_${i}`] || orig
        );
      }
      if (doc.uitgebreideTekst) {
        patch.uitgebreideTekst_en = applyPortableText(
          doc.uitgebreideTekst,
          "uitgebreideTekst",
          translated
        );
      }
      break;

    case "kernStandpunt":
      if (translated.samenvatting) patch.samenvatting_en = translated.samenvatting;
      if (Array.isArray(doc.speerpunten) && doc.speerpunten.length > 0) {
        patch.speerpunten_en = doc.speerpunten.map(
          (orig, i) => translated[`speerpunten_${i}`] || orig
        );
      }
      break;

    case "lid":
      if (translated.portefeuille) patch.portefeuille_en = translated.portefeuille;
      if (translated.quote) patch.quote_en = translated.quote;
      if (doc.biografie) {
        patch.biografie_en = applyPortableText(doc.biografie, "biografie", translated);
      }
      break;

    case "faq":
      if (translated.vraag) patch.vraag_en = translated.vraag;
      if (translated.antwoord) patch.antwoord_en = translated.antwoord;
      break;

    case "nieuwsbericht":
      if (translated.titel) patch.titel_en = translated.titel;
      if (translated.samenvatting) patch.samenvatting_en = translated.samenvatting;
      if (translated.afbeeldingAlt) patch.afbeeldingAlt_en = translated.afbeeldingAlt;
      if (doc.inhoud) {
        patch.inhoud_en = applyPortableText(doc.inhoud, "inhoud", translated);
      }
      break;
  }

  return patch;
}
