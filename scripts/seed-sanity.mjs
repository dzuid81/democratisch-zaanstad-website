#!/usr/bin/env node
/**
 * Eenmalig Sanity-importscript voor Democratisch Zaanstad.
 *
 * Vult de Sanity-dataset (standaard: "production") automatisch met:
 *  - Site-instellingen (contactgegevens, socials, homepage-banners, PDF-verwijzing)
 *  - Alle 11 definitieve standpunten (incl. korte samenvatting, koers, actiepunten & citaat)
 *  - Alle 7 plaatsen ("Standpunten per plaats")
 *  - Alle 6 teamleden (incl. upload van de 6 studio-portretfoto's naar Sanity)
 *  - Alle 6 veelgestelde vragen (FAQ)
 *  - Optioneel (--include-nieuws): ook de 12 voorbeeld-nieuwsberichten incl. foto's
 *
 * Gebruik:
 *   npm run seed:sanity:dry                           # Veilige test zonder wijzigingen (geen token nodig)
 *   SANITY_API_WRITE_TOKEN="..." npm run seed:sanity  # Importeert alleen ontbrekende documenten (veilig!)
 *
 * Extra opties:
 *   --dry-run         Toon precies wat er geïmporteerd zou worden, zonder iets te schrijven
 *   --overwrite       Overschrijf bestaande documenten met dezelfde ID (standaard blijven bestaande behouden)
 *   --include-nieuws  Importeer ook de 12 voorbeeld-nieuwsberichten (standaard overgeslagen)
 *   --upload-pdf      Upload het lokale PDF-verkiezingsprogramma ook als Sanity-bestand
 */

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { createClient } from "next-sanity";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");
const PUBLIC_DIR = path.join(ROOT_DIR, "public");

// 1. Lees .env.local en .env zonder bestaande omgevingsvariabelen te overschrijven
function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIndex = line.indexOf("=");
    if (eqIndex === -1) continue;
    const key = line.slice(0, eqIndex).trim();
    let value = line.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
}

loadEnvFile(path.join(ROOT_DIR, ".env.local"));
loadEnvFile(path.join(ROOT_DIR, ".env"));

// 2. CLI-argumenten verwerken
const args = new Set(process.argv.slice(2));
const DRY_RUN = args.has("--dry-run");
const OVERWRITE = args.has("--overwrite");
const INCLUDE_NIEUWS = args.has("--include-nieuws");
const UPLOAD_PDF = args.has("--upload-pdf");

const PROJECT_ID = (process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "").trim();
const DATASET = (process.env.NEXT_PUBLIC_SANITY_DATASET || "production").trim();
const API_VERSION = (
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-01-01"
).trim();
const WRITE_TOKEN = (process.env.SANITY_API_WRITE_TOKEN || "").trim();

function makeKey(prefix, index, text) {
  const hash = crypto
    .createHash("sha1")
    .update(`${prefix}:${index}:${text}`)
    .digest("hex")
    .slice(0, 10);
  return `${prefix}-${index}-${hash}`;
}

function paragraphsToPortableText(paragraphs, prefix) {
  return (paragraphs || [])
    .map((text) => String(text || "").trim())
    .filter(Boolean)
    .map((text, index) => ({
      _type: "block",
      _key: makeKey(prefix, index, text),
      style: "normal",
      markDefs: [],
      children: [
        {
          _type: "span",
          _key: makeKey(`${prefix}-span`, index, text),
          text,
          marks: [],
        },
      ],
    }));
}

function getContentType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === ".webp") return "image/webp";
  if (ext === ".png") return "image/png";
  if (ext === ".jpg" || ext === ".jpeg") return "image/jpeg";
  if (ext === ".pdf") return "application/pdf";
  return "application/octet-stream";
}

function resolvePublicFile(relativeUrl) {
  if (!relativeUrl || !relativeUrl.startsWith("/")) return null;
  const fullPath = path.join(PUBLIC_DIR, relativeUrl.replace(/^\/+/, ""));
  return fs.existsSync(fullPath) ? fullPath : null;
}

async function main() {
  if (!PROJECT_ID || !/^[a-z0-9-]+$/i.test(PROJECT_ID)) {
    console.error(
      "FOUT: NEXT_PUBLIC_SANITY_PROJECT_ID ontbreekt of is ongeldig.\n" +
        'Controleer .env.local (bijv. NEXT_PUBLIC_SANITY_PROJECT_ID="vfzrhwus").'
    );
    process.exit(1);
  }

  if (!DRY_RUN && !WRITE_TOKEN) {
    console.error(
      [
        "FOUT: SANITY_API_WRITE_TOKEN is niet ingesteld.",
        "",
        "Zo maak je een tijdelijke schrijfsleutel aan in Sanity:",
        `  1. Ga naar https://www.sanity.io/manage/personal/project/${PROJECT_ID}/api#tokens`,
        '  2. Klik op "Add API token", geef het de naam "Eenmalige import" en kies rol "Editor".',
        "  3. Kopieer de sleutel en voer dit commando uit:",
        '     SANITY_API_WRITE_TOKEN="plak-hier-je-token" npm run seed:sanity',
        "  4. Verwijder het tijdelijke token daarna weer in Sanity zodra de import klaar is.",
        "",
        "Tip: test eerst veilig zonder token met: npm run seed:sanity:dry",
      ].join("\n")
    );
    process.exit(1);
  }

  // Importeer rechtstreeks de actuele brongegevens uit src/data/mockData.ts
  const {
    mockSiteInstellingen,
    mockStandpunten,
    mockWijkStandpunten,
    mockLeden,
    mockFaqItems,
    mockNieuwsberichten,
  } = await import("../src/data/mockData.ts");

  console.log("============================================================");
  console.log("  Sanity-import — Democratisch Zaanstad");
  console.log("============================================================");
  console.log(`  Project ID : ${PROJECT_ID}`);
  console.log(`  Dataset    : ${DATASET}`);
  console.log(
    `  Modus      : ${DRY_RUN ? "DRY-RUN (geen wijzigingen)" : OVERWRITE ? "OVERWRITE (bestaande overschrijven)" : "VEILIG (alleen nieuwe aanmaken)"}`
  );
  console.log(
    `  Nieuws     : ${INCLUDE_NIEUWS ? `Ja (${mockNieuwsberichten.length} voorbeeldberichten)` : "Nee (overgeslagen — gebruik --include-nieuws om mee te nemen)"}`
  );
  console.log(
    `  PDF-upload : ${UPLOAD_PDF ? "Ja (uploadt PDF als Sanity-bestand)" : "Nee (gebruikt /downloads/verkiezingsprogramma-democratisch-zaanstad.pdf)"}`
  );
  console.log("------------------------------------------------------------");

  const client = DRY_RUN
    ? null
    : createClient({
        projectId: PROJECT_ID,
        dataset: DATASET,
        apiVersion: API_VERSION,
        token: WRITE_TOKEN,
        useCdn: false,
      });

  // Cache om dubbele uploads van dezelfde afbeelding te voorkomen
  const uploadedAssetCache = new Map();

  async function uploadAsset(kind, publicUrl) {
    const filePath = resolvePublicFile(publicUrl);
    if (!filePath) {
      console.warn(`  ! Bestand niet gevonden (overgeslagen): ${publicUrl}`);
      return undefined;
    }

    if (DRY_RUN) {
      return { _dryRunFile: publicUrl };
    }

    if (uploadedAssetCache.has(filePath)) {
      return uploadedAssetCache.get(filePath);
    }

    const filename = path.basename(filePath);
    const contentType = getContentType(filePath);
    const stream = fs.createReadStream(filePath);
    const asset = await client.assets.upload(kind, stream, {
      filename,
      contentType,
    });
    const ref = {
      _type: kind,
      asset: {
        _type: "reference",
        _ref: asset._id,
      },
    };
    uploadedAssetCache.set(filePath, ref);
    console.log(`  + Geüpload (${kind}): ${filename} -> ${asset._id}`);
    return ref;
  }

  const documents = [];

  // A. Site-instellingen (singleton)
  const pdfAsset = UPLOAD_PDF
    ? await uploadAsset("file", mockSiteInstellingen.verkiezingsprogrammaPdfUrl)
    : undefined;

  const siteInstellingenDoc = {
    _id: "siteInstellingen",
    _type: "siteInstellingen",
    partijnaam: mockSiteInstellingen.partijnaam,
    slogan: mockSiteInstellingen.slogan,
    email: mockSiteInstellingen.email,
    opzegEmail: mockSiteInstellingen.opzegEmail,
    adres: mockSiteInstellingen.adres,
    postbus: mockSiteInstellingen.postbus,
    verkiezingsprogrammaPdfUrl: mockSiteInstellingen.verkiezingsprogrammaPdfUrl,
    ...(pdfAsset && !DRY_RUN ? { verkiezingsprogrammaPdf: pdfAsset } : {}),
    socials: mockSiteInstellingen.socials,
    linkerBanner: mockSiteInstellingen.linkerBanner,
    rechterBanner: mockSiteInstellingen.rechterBanner,
  };
  documents.push(siteInstellingenDoc);

  // B. 11 Definitieve Standpunten
  for (const s of mockStandpunten) {
    documents.push({
      _id: `standpunt-${s.slug}`,
      _type: "standpunt",
      thema: s.thema,
      slug: { _type: "slug", current: s.slug },
      korteSamenvatting: s.korteSamenvatting,
      uitgebreideTekst: paragraphsToPortableText(
        s.uitgebreideTekst,
        `sp-${s.volgorde}`
      ),
      kernpunten: s.kernpunten || [],
      quote: s.quote || "",
      volgorde: s.volgorde,
    });
  }

  // C. 7 Standpunten per plaats
  for (const k of mockWijkStandpunten) {
    documents.push({
      _id: `kern-${k.id}`,
      _type: "kernStandpunt",
      wijk: k.wijk,
      slug: { _type: "slug", current: k.id },
      samenvatting: k.samenvatting,
      speerpunten: k.speerpunten || [],
    });
  }

  // D. 6 Teamleden + portretfoto's
  for (const l of mockLeden) {
    const portretAsset = await uploadAsset("image", l.portretfoto);
    documents.push({
      _id: `lid-${l.slug}`,
      _type: "lid",
      naam: l.naam,
      slug: { _type: "slug", current: l.slug },
      ...(portretAsset && !DRY_RUN ? { portretfoto: portretAsset } : {}),
      functielabels: l.functielabels || [],
      portefeuille: l.portefeuille,
      woonplaats: l.woonplaats,
      email: l.email,
      socials: l.socials || {},
      quote: l.quote || "",
      biografie: paragraphsToPortableText(l.biografie, `lid-${l.volgorde}`),
      volgorde: l.volgorde,
    });
  }

  // E. 6 Veelgestelde vragen (FAQ)
  for (const f of mockFaqItems) {
    documents.push({
      _id: `faq-${f.volgorde}`,
      _type: "faq",
      vraag: f.vraag,
      antwoord: f.antwoord,
      volgorde: f.volgorde,
    });
  }

  // F. Optioneel: 12 voorbeeld-nieuwsberichten
  if (INCLUDE_NIEUWS) {
    for (const n of mockNieuwsberichten) {
      const imgAsset = await uploadAsset("image", n.afbeelding);
      documents.push({
        _id: `nieuws-${n.slug}`,
        _type: "nieuwsbericht",
        titel: n.titel,
        slug: { _type: "slug", current: n.slug },
        datum: n.datum,
        categorie: n.categorie,
        ...(imgAsset && !DRY_RUN
          ? { afbeelding: { ...imgAsset, alt: n.afbeeldingAlt || n.titel } }
          : {}),
        samenvatting: n.samenvatting,
        inhoud: paragraphsToPortableText(n.inhoud, `nw-${n.slug}`),
        auteur: n.auteur || "Fractie Democratisch Zaanstad",
      });
    }
  }

  // Overzicht per documenttype
  const counts = documents.reduce((acc, doc) => {
    acc[doc._type] = (acc[doc._type] || 0) + 1;
    return acc;
  }, {});

  console.log("Te verwerken documenten:");
  for (const [type, count] of Object.entries(counts)) {
    console.log(`  - ${type}: ${count}`);
  }
  console.log(`  Totaal: ${documents.length} documenten`);

  if (DRY_RUN) {
    const portraitFiles = mockLeden
      .map((l) => l.portretfoto)
      .filter((p) => Boolean(resolvePublicFile(p)));
    console.log(`  Portretfoto's klaar voor upload: ${portraitFiles.length}`);
    console.log("------------------------------------------------------------");
    console.log(
      "DRY-RUN geslaagd! Er is niets gewijzigd in Sanity.\n" +
        "Start de echte import zodra je een tijdelijke Editor-token hebt:\n" +
        '  SANITY_API_WRITE_TOKEN="jouw-token" npm run seed:sanity'
    );
    return;
  }

  // Schrijf alle documenten in één nette Sanity-transactie
  console.log("------------------------------------------------------------");
  console.log("Documenten opslaan in Sanity...");
  const tx = client.transaction();
  for (const doc of documents) {
    if (OVERWRITE) {
      tx.createOrReplace(doc);
    } else {
      tx.createIfNotExists(doc);
    }
  }
  const result = await tx.commit();
  console.log(
    `Klaar! Transactie ${result.transactionId} verwerkt (${documents.length} documenten).`
  );
  console.log(
    "Open /studio om alle ingeladen standpunten, plaatsen, leden, FAQ's en instellingen te bekijken."
  );
  console.log(
    "Vergeet niet je tijdelijke Editor-token weer te verwijderen in sanity.io/manage -> API -> Tokens."
  );
}

main().catch((err) => {
  console.error("Fout tijdens Sanity-import:", err?.message || err);
  process.exit(1);
});
