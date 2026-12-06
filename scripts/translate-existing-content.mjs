#!/usr/bin/env node
/**
 * Eenmalig (en herstartbaar) CLI-migratiescript om alle bestaande Nederlandse Sanity-documenten
 * via de Gemini API (gemini-3.5-flash-lite) te vertalen naar het Engels en direct te publiceren.
 *
 * Gebruik:
 *   node scripts/translate-existing-content.mjs --dry-run
 *   node scripts/translate-existing-content.mjs --only-type=standpunt
 *   node scripts/translate-existing-content.mjs --only-type=nieuwsbericht --limit=10
 *   node scripts/translate-existing-content.mjs
 *
 * Benodigde omgevingsvariabelen (in .env.local of via shell):
 *   GEMINI_API_KEY
 *   SANITY_API_WRITE_TOKEN (of SANITY_API_TOKEN)
 *   NEXT_PUBLIC_SANITY_PROJECT_ID (standaard: vfzrhwus)
 *   NEXT_PUBLIC_SANITY_DATASET (standaard: production)
 */

import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

// Laad eventuele lokale .env.local variabelen (zonder bestaande shell-env te overschrijven)
const envPath = path.resolve(process.cwd(), ".env.local");
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = val;
  }
}

const ALL_TYPES = [
  "siteInstellingen",
  "standpunt",
  "kernStandpunt",
  "lid",
  "faq",
  "nieuwsbericht",
];

const SYSTEM_INSTRUCTION = `You are the official Dutch-to-English translator for the local political party Democratisch Zaanstad in Zaanstad, the Netherlands.

STRICT RULES — FOLLOW EVERY SINGLE RULE WITHOUT EXCEPTION:
1. Style & tone: Clear, down-to-earth, accessible British/European English (CEFR B1 level), matching a pragmatic, resident-focused local political party. Avoid stiff bureaucratic jargon. Never add emojis.
2. Party name & proper nouns:
   - NEVER translate "Democratisch Zaanstad" (never write "Democratic Zaanstad" and never abbreviate to "DZ" in running prose).
   - Keep Dutch place names, villages, neighbourhoods, buildings and street names untranslated (e.g. Assendelft, Koog aan de Zaan, Krommenie, Westzaan, Wormerveer, Zaandam, Zaandijk, Zaanse Schans, Guisweg, Hembrugterrein, Stadhuisplein 100, Poelenburg).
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
   - Return ONLY a valid JSON object with the EXACT same keys and their English translations as string values.
   - Preserve leading/trailing whitespace inside individual Portable Text span strings.
   - Do not add, remove or rename any JSON key.`;

// Parse CLI flags
const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const force = args.includes("--force");
const onlyTypeArg = args.find((a) => a.startsWith("--only-type="));
const limitArg = args.find((a) => a.startsWith("--limit="));
const delayArg = args.find((a) => a.startsWith("--delay-ms="));

const targetTypes = onlyTypeArg
  ? onlyTypeArg
      .split("=")[1]
      .split(",")
      .map((s) => s.trim())
      .filter((t) => ALL_TYPES.includes(t))
  : ALL_TYPES;
const maxLimit = limitArg ? Math.max(1, Number(limitArg.split("=")[1]) || 0) : Infinity;
const delayMs = delayArg ? Math.max(200, Number(delayArg.split("=")[1]) || 800) : 800;

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "vfzrhwus";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-01-01";
const sanityToken =
  process.env.SANITY_API_WRITE_TOKEN?.trim() || process.env.SANITY_API_TOKEN?.trim() || "";
const geminiKey = process.env.GEMINI_API_KEY?.trim() || "";
const geminiModel = process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash-lite";

function collectPortable(blocks, prefix, bag) {
  if (!Array.isArray(blocks)) return;
  blocks.forEach((item, bi) => {
    if (!item || typeof item !== "object") return;
    if (item._type === "block" && Array.isArray(item.children)) {
      item.children.forEach((child, si) => {
        if (child && child._type === "span" && typeof child.text === "string" && child.text.trim()) {
          bag[`${prefix}_b${bi}_s${si}`] = child.text;
        }
      });
    } else if (item._type === "image") {
      if (typeof item.alt === "string" && item.alt.trim()) bag[`${prefix}_b${bi}_alt`] = item.alt;
      if (typeof item.bijschrift === "string" && item.bijschrift.trim()) {
        bag[`${prefix}_b${bi}_cap`] = item.bijschrift;
      }
    }
  });
}

function applyPortable(blocks, prefix, translated) {
  if (!Array.isArray(blocks)) return undefined;
  const cloned = JSON.parse(JSON.stringify(blocks));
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

function extractBag(doc) {
  const bag = {};
  const add = (k, v) => {
    if (typeof v === "string" && v.trim()) bag[k] = v;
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
      collectPortable(doc.uitgebreideTekst, "uitgebreideTekst", bag);
      break;
    case "kernStandpunt":
      add("samenvatting", doc.samenvatting);
      (doc.speerpunten || []).forEach((p, i) => add(`speerpunten_${i}`, p));
      break;
    case "lid":
      add("portefeuille", doc.portefeuille);
      add("quote", doc.quote);
      collectPortable(doc.biografie, "biografie", bag);
      break;
    case "faq":
      add("vraag", doc.vraag);
      add("antwoord", doc.antwoord);
      break;
    case "nieuwsbericht":
      add("titel", doc.titel);
      add("samenvatting", doc.samenvatting);
      add("afbeeldingAlt", doc.afbeelding?.alt);
      collectPortable(doc.inhoud, "inhoud", bag);
      break;
  }
  return bag;
}

function computeHash(doc, bag) {
  const sorted = {};
  for (const k of Object.keys(bag).sort()) sorted[k] = bag[k];
  return crypto.createHash("sha256").update(`${doc._type}:${JSON.stringify(sorted)}`).digest("hex");
}

function buildPatch(doc, translated, hash) {
  const patch = { nlSourceHash: hash, enTranslatedAt: new Date().toISOString() };
  switch (doc._type) {
    case "siteInstellingen":
      if (translated.slogan) patch.slogan_en = translated.slogan;
      patch.linkerBanner_en = {
        titel: translated.linkerBanner_titel || doc.linkerBanner?.titel,
        tekst: translated.linkerBanner_tekst || doc.linkerBanner?.tekst,
        linkTekst: translated.linkerBanner_linkTekst || doc.linkerBanner?.linkTekst,
      };
      patch.rechterBanner_en = {
        titel: translated.rechterBanner_titel || doc.rechterBanner?.titel,
        tekst: translated.rechterBanner_tekst || doc.rechterBanner?.tekst,
        linkTekst: translated.rechterBanner_linkTekst || doc.rechterBanner?.linkTekst,
      };
      break;
    case "standpunt":
      if (translated.thema) patch.thema_en = translated.thema;
      if (translated.korteSamenvatting) patch.korteSamenvatting_en = translated.korteSamenvatting;
      if (translated.quote) patch.quote_en = translated.quote;
      if (Array.isArray(doc.kernpunten) && doc.kernpunten.length > 0) {
        patch.kernpunten_en = doc.kernpunten.map((o, i) => translated[`kernpunten_${i}`] || o);
      }
      if (doc.uitgebreideTekst) {
        patch.uitgebreideTekst_en = applyPortable(doc.uitgebreideTekst, "uitgebreideTekst", translated);
      }
      break;
    case "kernStandpunt":
      if (translated.samenvatting) patch.samenvatting_en = translated.samenvatting;
      if (Array.isArray(doc.speerpunten) && doc.speerpunten.length > 0) {
        patch.speerpunten_en = doc.speerpunten.map((o, i) => translated[`speerpunten_${i}`] || o);
      }
      break;
    case "lid":
      if (translated.portefeuille) patch.portefeuille_en = translated.portefeuille;
      if (translated.quote) patch.quote_en = translated.quote;
      if (doc.biografie) patch.biografie_en = applyPortable(doc.biografie, "biografie", translated);
      break;
    case "faq":
      if (translated.vraag) patch.vraag_en = translated.vraag;
      if (translated.antwoord) patch.antwoord_en = translated.antwoord;
      break;
    case "nieuwsbericht":
      if (translated.titel) patch.titel_en = translated.titel;
      if (translated.samenvatting) patch.samenvatting_en = translated.samenvatting;
      if (translated.afbeeldingAlt) patch.afbeeldingAlt_en = translated.afbeeldingAlt;
      if (doc.inhoud) patch.inhoud_en = applyPortable(doc.inhoud, "inhoud", translated);
      break;
  }
  return patch;
}

async function translateBag(bag) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    geminiModel
  )}:generateContent?key=${encodeURIComponent(geminiKey)}`;

  const payload = {
    systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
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
    generationConfig: { temperature: 0.2, responseMimeType: "application/json" },
  };

  let lastErr;
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.status === 429 || res.status === 503 || res.status === 500) {
        const wait = Math.min(20000, 2000 * Math.pow(2, attempt));
        console.warn(`  Rate-limit/tijdelijke fout (${res.status}), wacht ${wait}ms...`);
        await new Promise((r) => setTimeout(r, wait));
        lastErr = new Error(`HTTP ${res.status}`);
        continue;
      }
      if (!res.ok) {
        throw new Error(`Gemini HTTP ${res.status}: ${(await res.text()).slice(0, 300)}`);
      }
      const data = await res.json();
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!text) throw new Error("Leeg Gemini-antwoord");
      const parsed = JSON.parse(text);
      const out = {};
      for (const k of Object.keys(bag)) {
        out[k] = typeof parsed[k] === "string" ? parsed[k] : bag[k];
      }
      return out;
    } catch (err) {
      lastErr = err;
      if (attempt < 3) await new Promise((r) => setTimeout(r, 1500 * (attempt + 1)));
    }
  }
  throw lastErr;
}

async function fetchPublishedDocs(type) {
  const q = encodeURIComponent(
    `*[_type == "${type}" && !(_id in path("drafts.**"))] | order(datum desc, volgorde asc, wijk asc)`
  );
  const url = `https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}?query=${q}`;
  const res = await fetch(url, {
    headers: sanityToken ? { Authorization: `Bearer ${sanityToken}` } : {},
  });
  if (!res.ok) throw new Error(`Sanity query fout voor ${type}: HTTP ${res.status}`);
  const json = await res.json();
  return json.result || [];
}

async function patchSanityDoc(id, fields) {
  const url = `https://${projectId}.api.sanity.io/v${apiVersion}/data/mutate/${dataset}`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${sanityToken}`,
    },
    body: JSON.stringify({ mutations: [{ patch: { id, set: fields } }] }),
  });
  if (!res.ok) {
    throw new Error(`Sanity patch fout voor ${id}: HTTP ${res.status} ${(await res.text()).slice(0, 200)}`);
  }
  return res.json();
}

async function main() {
  if (targetTypes.length === 0) {
    console.error(`Ongeldige --only-type waarde. Kies uit: ${ALL_TYPES.join(", ")}`);
    process.exit(1);
  }

  console.log("=== Democratisch Zaanstad — Sanity NL -> EN migratiescript ===");
  console.log(`Project: ${projectId}/${dataset} | Model: ${geminiModel}`);
  console.log(`Modus: ${dryRun ? "DRY-RUN (alleen analyse)" : "LIVE PUBLICEREN"} | Force: ${force}`);
  console.log(`Typen: ${targetTypes.join(", ")} | Limiet: ${maxLimit === Infinity ? "geen" : maxLimit}`);

  if (!dryRun) {
    if (!geminiKey) {
      console.error("Fout: GEMINI_API_KEY ontbreekt.");
      process.exit(1);
    }
    if (!sanityToken) {
      console.error("Fout: SANITY_API_WRITE_TOKEN (of SANITY_API_TOKEN) ontbreekt.");
      process.exit(1);
    }
  }

  const allDocs = [];
  for (const type of targetTypes) {
    const docs = await fetchPublishedDocs(type);
    console.log(`  Gevonden ${type}: ${docs.length} gepubliceerde documenten`);
    allDocs.push(...docs);
  }

  const toTranslate = [];
  let alreadyUpToDate = 0;

  for (const doc of allDocs) {
    const bag = extractBag(doc);
    if (Object.keys(bag).length === 0) continue;
    const hash = computeHash(doc, bag);
    if (!force && doc.nlSourceHash && doc.nlSourceHash === hash) {
      alreadyUpToDate++;
      continue;
    }
    toTranslate.push({ doc, bag, hash });
  }

  const selected = toTranslate.slice(0, maxLimit);
  console.log(
    `\nSamenvatting: ${allDocs.length} totaal | ${alreadyUpToDate} al up-to-date | ${toTranslate.length} te vertalen | ${selected.length} in deze run`
  );

  if (dryRun) {
    const perType = {};
    for (const item of selected) {
      perType[item.doc._type] = (perType[item.doc._type] || 0) + 1;
    }
    console.log("Te vertalen per type:", perType);
    console.log("Dry-run afgerond (er zijn geen API-calls gedaan en niets geschreven).");
    return;
  }

  let okCount = 0;
  const errors = [];

  for (let i = 0; i < selected.length; i++) {
    const { doc, bag, hash } = selected[i];
    const label = doc.titel || doc.thema || doc.naam || doc.wijk || doc.vraag || doc._id;
    process.stdout.write(
      `[${i + 1}/${selected.length}] (${doc._type}) ${String(label).slice(0, 60)} ... `
    );
    try {
      const translated = await translateBag(bag);
      const patch = buildPatch(doc, translated, hash);
      await patchSanityDoc(doc._id, patch);
      okCount++;
      console.log(`OK (${Object.keys(bag).length} velden)`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      errors.push({ id: doc._id, type: doc._type, error: msg });
      console.log(`FOUT: ${msg}`);
    }
    if (i < selected.length - 1) {
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }

  console.log(`\nAfgerond: ${okCount}/${selected.length} vertaald en gepubliceerd, ${errors.length} fouten.`);
  if (errors.length > 0) {
    console.error("Foutenoverzicht:", errors);
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error("Fatale fout:", err);
  process.exit(1);
});
