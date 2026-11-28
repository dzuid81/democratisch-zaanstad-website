# Democratisch Zaanstad — Website & Sanity CMS

Moderne, responsive en toegankelijke (WCAG 2.1 AA) website voor **Democratisch Zaanstad** (*Gewoon Gezond Verstand*), gebouwd met **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion** en **Sanity CMS**.

---

## Snel starten

```bash
npm install
npm run dev
```

Open daarna de website in uw browser op `http://localhost:3000`.
De website werkt direct uit de doos met realistische Nederlandse dummy-data gericht op Zaanstad. Zodra u Sanity CMS koppelt, worden alle pagina's automatisch gevoed vanuit het CMS.

---

## Sanity CMS koppelen (`/studio`)

Alle vijf Nederlandstalige schema's (`nieuwsbericht`, `standpunt`, `lid`, `faq`, `siteInstellingen`) en de ingebouwde Sanity Studio op `/studio` zijn al volledig voorgeconfigureerd.

### Stappen om Sanity te activeren:
1. Maak een (gratis) Sanity-project aan op [sanity.io/manage](https://www.sanity.io/manage) met dataset `production`.
2. Kopieer `.env.example` naar `.env.local` in de hoofdmap:
   ```bash
   cp .env.example .env.local
   ```
3. Vul uw eigen Project ID in `.env.local` in:
   ```env
   NEXT_PUBLIC_SANITY_PROJECT_ID="uw_project_id"
   NEXT_PUBLIC_SANITY_DATASET="production"
   NEXT_PUBLIC_SANITY_API_VERSION="2025-01-01"
   ```
4. Ga in het Sanity-dashboard naar **API → CORS origins** en voeg `http://localhost:3000` (en uw uiteindelijke productiedomein) toe met **Allow credentials** aangevinkt.
5. Herstart de server (`npm run dev`) en ga naar `/studio` om in te loggen en direct nieuwsberichten, standpunten, ledenprofielen, veelgestelde vragen en site-instellingen te beheren.

---

## Eigen afbeeldingen en logo vervangen

Alle standaardbeelden staan netjes gegroepeerd in `public/images/` en het verkiezingsprogramma in `public/downloads/`. U kunt ze rechtstreeks overschrijven (met dezelfde bestandsnaam) zonder code te hoeven aanpassen:

| Onderdeel | Bestandslocatie | Aanbevolen verhouding |
| :--- | :--- | :--- |
| **Bewegende wolkenlucht (Hero)** | `public/images/clouds-sky-seamless.jpg` | Breed panorama (naadloos horizontaal, bijv. 2800×900 px) |
| **Groepsfoto voorgrond (Hero)** | `public/images/groepsfoto.jpg` | 16:9 (bijv. 1600×900 px) |
| **Luchtfoto Zaanstad** (Facebook & Word lid) | `public/images/zaanstad-luchtfoto.jpg` | 16:9 of 4:3 (hoge resolutie) |
| **Overige Zaanstad sfeerfoto's** | `public/images/zaandam-centrum.jpg`, `zaanstad-wonen.jpg`, `zaanstad-groen.jpg`, `zaanstad-buurt.jpg`, `zaanstad-raadzaal.jpg` | 4:3 |
| **Portretten leden** | `public/images/lid-1.jpg` t/m `lid-8.jpg` (of via Sanity CMS) | 3:4 staand |
| **Verkiezingsprogramma PDF** | `public/downloads/verkiezingsprogramma-democratisch-zaanstad.pdf` (of via *Site-instellingen* in Sanity CMS) | PDF |

### Eigen logo plaatsen
Het huidige merklogo is opgebouwd als haarscherpe SVG in `src/components/Logo.tsx`.
Om een eigen aangeleverd logo (`public/images/logo-dz.svg` of `.png`) te gebruiken:
1. Plaats uw logobestand in `public/images/logo-dz.svg`.
2. Vervang de inhoud van `src/components/Logo.tsx` door een `<Image src="/images/logo-dz.svg" alt="Democratisch Zaanstad" ... />` met behoud van de `compact`-prop voor de vloeiende scroll-animatie in `src/components/Header.tsx`.

---

## Belangrijkste mappen & componenten

- `src/app/(site)/` — Alle publieke pagina's:
  - `/` (Homepage)
  - `/standpunten` (Verkiezingsprogramma, thema-tabs & wijkstandpunten)
  - `/nieuws` & `/nieuws/[slug]` (Overzicht met paginering & detailpagina)
  - `/onze-mensen` & `/onze-mensen/[slug]` (Fractie/bestuur overzicht & 3-koloms profiel)
  - `/contact` (Gevalideerd contactformulier & FAQ-accordeon)
  - `/word-lid` (Uitgebreid aanmeldformulier met IBAN/postcode-validatie & AVG-blok)
  - `/juridisch/[slug]` (Statuten, HHR, Disclaimer, Privacy Policy, Cookiebeleid)
- `src/app/studio/[[...tool]]/` — Voorgeconfigureerde Nederlandstalige Sanity Studio
- `src/components/` — Herbruikbare componenten (`Header`, `Hero`, `NewsCarousel`, `PrioritiesGrid`, `MemberCarousel`, `SocialWhatsAppSection`, `Footer`, e.a.)
- `src/sanity/` — Sanity-schema's, GROQ-queries, desk-structuur en slimme data-fetcher met automatische fallback naar `src/data/mockData.ts`.
