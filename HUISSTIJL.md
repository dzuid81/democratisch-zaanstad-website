# Huisstijlhandboek — Democratisch Zaanstad

> **Versie:** 1.0 (Definitief vastgesteld op basis van codebase-inventarisatie en akkoord opdrachtgever).
> **Koppeling:** Automatisch actief in Antigravity via `.agents/rules/huisstijl.md` (`trigger: always_on`).
> **Werkregel:** Alleen onderdelen die daadwerkelijk nog ontbreken (zoals nog aan te leveren kanalen of vectorlogo's) blijven gemarkeerd met `[ONTBREEKT]` en mogen niet op eigen houtje worden ingevuld.

---

## 1. Merkidentiteit, kernwaarden, missie en doelgroepen

### 1.1 Organisatiegegevens
- **Officiële naam:** Democratisch Zaanstad *(in lopende tekst altijd voluit gebruiken — geen afkorting "DZ")*
- **Beeldmerk-monogram:** DZ *(uitsluitend onderdeel van het officiële logo)*
- **Pay-off / slogan:** Gewoon Gezond Verstand
- **Werkgebied:** Alle dorpen en wijken van de gemeente Zaanstad — de 7 kernen in alfabetische volgorde: **Assendelft**, **Koog aan de Zaan**, **Krommenie**, **Westzaan**, **Wormerveer**, **Zaandam**, **Zaandijk**
- **Contactgegevens:**
  - Algemeen e-mailadres: `info@democratischzaanstad.nl`
  - Ledenadministratie / opzegging: `ledenadministratie@democratischzaanstad.nl`
  - Bezoekadres: `Stadhuisplein 100, 1506 MZ Zaandam`
  - Postadres: `Postbus 1420, 1500 AK Zaandam`
  - Definitieve domeinnaam: `[ONTBREEKT]` *(configureerbaar via `NEXT_PUBLIC_SITE_URL`)*
  - Officiële social-media-URL's (geverifieerd via `democratischzaanstad.nl`):
    - X: `https://x.com/DZaanstad`
    - Facebook: `https://www.facebook.com/DemZaanstad/`
    - Instagram: `https://www.instagram.com/democratischzaanstad/`
    - LinkedIn: `https://nl.linkedin.com/company/democratisch-zaanstad`
    - YouTube: `https://www.youtube.com/@democratischzaanstad6564`
  - Officieel WhatsApp-kanaal & WhatsApp-fractienummer: `[ONTBREEKT]`

### 1.2 Missie
> Democratisch Zaanstad stelt het Zaanse belang onafhankelijk van landelijke politiek centraal. De partij wil de kloof tussen bestuur en samenleving dichten door beleid mét inwoners te maken vanuit gewoon gezond verstand, dossierkennis en daadkracht.

### 1.3 Kernwaarden
1. **Directe democratie en betrokkenheid** — beleid maken mét inwoners, luisteren vóórdat besluiten vallen.
2. **Lokale onafhankelijkheid** — vrij van Haagse partijlijnen; het Zaanse belang staat altijd voorop.
3. **Daadkracht en resultaatgerichtheid** — nuchtere oplossingen, dossierkennis en zichtbaar resultaat in de buurt.
4. **Eerlijkheid en betrouwbaarheid** — duidelijke taal, transparante keuzes en gemaakte afspraken nakomen.
5. **Rechtvaardigheid** — eerlijke behandeling voor alle Zaankanters, van jong tot oud, in alle dorpen en wijken.

### 1.4 Doelgroep
- **Alle Zaanse inwoners, jong en oud** — in alle dorpen en wijken van Zaanstad. Elke uiting moet daarom direct begrijpelijk, toegankelijk en herkenbaar zijn voor zowel jongeren en jonge gezinnen als werkenden, ondernemers en senioren.

---

## 2. Kleurenpalet

### 2.1 Primaire en secundaire merkkleuren

| Rol | Naam | HEX | RGB | Pantone (PMS) | CMYK (drukwerk) | WCAG-contrast op wit |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primair** | DZ Groen | `#174734` | `23, 71, 52` | **Pantone Groen 567 C** | `C88 M24 Y66 K74` *(Color Bridge Coated)* · digitaal-eq. `C68 M0 Y27 K72` | `10,57:1` (AAA) |
| **Primair (donker/hover)** | DZ Groen Donker | `#0F3325` | `15, 51, 37` | — | `C71 M0 Y27 K80` | `13,81:1` (AAA) |
| **Primair (licht)** | DZ Groen Licht | `#205C44` | `32, 92, 68` | — | `C65 M0 Y26 K64` | `7,85:1` (AAA) |
| **Secundair / Accent** | DZ Oranje | `#FE5000` | `254, 80, 0` | **Pantone Orange 021 C** | `C0 M65 Y100 K0` *(Color Bridge Coated)* · digitaal-eq. `C0 M69 Y100 K0` | `3,30:1` *(alleen groot/UI)* |
| **Secundair (donker/hover)** | DZ Oranje Donker | `#D94400` | `217, 68, 0` | — | `C0 M69 Y100 K15` | `4,40:1` *(groot/UI)* |

### 2.2 Neutrale & ondersteunende kleuren

| Rol | Naam | HEX | RGB | CMYK (drukwerk) | WCAG-contrast op wit |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Basisachtergrond** | Wit | `#FFFFFF` | `255, 255, 255` | `C0 M0 Y0 K0` | — |
| **Sectie-achtergrond** | Warm Beige / Zand | `#F6F3EE` | `246, 243, 238` | `C0 M1 Y3 K4` | `1,11:1` |
| **Kaartbalk / paneel** | Crème | `#FAF8F5` | `250, 248, 245` | `C0 M1 Y2 K2` | `1,06:1` |
| **Portret-verloop** | Zand-verloop | `#EDE8E0` → `#DFD8CC` | `237,232,224` → `223,216,204` | `C0 M2 Y5 K7` → `C0 M3 Y9 K13` | — |
| **Hoofdtekst** | Donker Inkt | `#1A2420` | `26, 36, 32` | `C28 M0 Y11 K86` *(kleine druktekst ≤12 pt: `C0 M0 Y0 K95`)* | `15,94:1` (AAA) |
| **Subtekst / toelichting** | Gedempt Grijsgroen | `#55615C` | `85, 97, 92` | `C12 M0 Y5 K62` *(kleine druktekst: `C0 M0 Y0 K70`)* | `6,46:1` (AA) |
| **Footer / donker vlak** | Antraciet | `#2B2B2B` | `43, 43, 43` | `C0 M0 Y0 K83` | `14,16:1` (AAA) |

### 2.3 Functionele labels & badges (website `src/lib/format.ts`)
- **Primair / Wonen / Fractievoorzitter:** `#174734` (witte tekst)
- **Accent / Verkeer / Lijsttrekker:** `#FE5000` (witte tekst)
- **Raadslid:** `#225C44` · **Duoraadslid:** `#2E6B52` · **Bestuur & Veiligheid:** `#2B2B2B` · **Fractiemedewerker / Steunfractielid:** `#4A5E56`
- **Economie:** `#1E5B6B` · **Groen & Erfgoed:** `#2C6B43` · **Duurzaamheid:** `#1E6B52` · **Zorg:** `#8A3B2B` · **Jeugd & Sport:** `#D94400`

### 2.4 Contrast- en gebruiksregels
- **Kleurbalans:** Lichte, rustige vlakken (`#FFFFFF` en `#F6F3EE`) als basis (±75%), gedragen door **DZ Groen (`#174734`)** voor structuur, koppen en knoppen (±20%), met **DZ Oranje (`#FE5000`)** als krachtig accent voor hover-staten, vinkjes, labels en focus-kaders (±5%).
- **WCAG 2.1 AA:** Gebruik `#FE5000` **nooit** voor kleine lopende tekst op wit (`3,30:1`) of beige (`2,98:1`). Gebruik oranje wel voor grote/vette koppen (≥18 pt of ≥14 pt vet), knoppen met witte vette tekst, iconen, randen en het verplichte focus-kader (`3px solid #FE5000`).
- **Drukwerk-advies:** Gebruik bij voorkeur het Europese kleurprofiel **PSO Coated v3** (of **ISO Coated v2**). Vraag bij grote oplages met grote groene/oranje vlakken altijd een kleurproef aan of kies waar mogelijk voor **PMS 567 C** en **PMS Orange 021 C** als steunkleuren.

---

## 3. Typografie

### 3.1 Website (primair — `src/app/layout.tsx` & `src/app/globals.css`)
- **Koppen (`h1`–`h6`, `--font-display`):** `Google Sans Flex` (`letter-spacing: -0.02em`, fallback: `Google Sans`, `ui-sans-serif`, `system-ui`, `sans-serif`)
- **Broodtekst & UI (`body`, `--font-sans`):** `Google Sans` (fallback: `ui-sans-serif`, `system-ui`, `sans-serif`)

### 3.2 Universeel vervangend lettertype (Google-apps & drukwerk)
Omdat `Google Sans` / `Google Sans Flex` niet in alle Google Workspace-editors standaard kiesbaar is en licentietechnisch niet vrij in drukwerk-PDF's mag worden ingesloten, is het meest gelijkende vrij-licentieerbare alternatief vastgelegd:
- **Google Docs, Google Slides, Google Forms, Google Sheets, Canva & PDF-X drukwerk:** **`Plus Jakarta Sans`** *(SIL Open Font License — vrij insluitbaar in drukwerk en beschikbaar in Google Docs/Slides via Lettertype → Meer lettertypen)*.
  - *Gewichten:* `ExtraBold (800)` / `Bold (700)` voor koppen, `SemiBold (600)` voor subkoppen/labels, `Regular (400)` / `Medium (500)` voor broodtekst, `ExtraLight (200)` voor de pay-off naast de partijnaam.
  - *Secundaire nood-fallback (indien Plus Jakarta Sans niet geladen kan worden):* `DM Sans` of `Arial, Helvetica, sans-serif`.
- **E-mailnieuwsbrieven & systeemmails (`src/lib/mailer.ts`):** `Arial, Helvetica, sans-serif`.

### 3.3 Typografische schaal

| Niveau | Website (px / Tailwind) | Google Docs / Print A4 (pt) | Google Slides 16:9 (pt) | Gewicht & kleur |
| :--- | :--- | :--- | :--- | :--- |
| **Hoofdtitel (H1)** | `36–48 px` (`text-4xl sm:text-5xl`) | `20–24 pt` (regelafstand `1,15`) | `36–44 pt` | ExtraBold (800) · `#174734` |
| **Sectiekop (H2)** | `30–42 px` (`text-3xl sm:text-4xl`) | `14–16 pt` (regelafstand `1,2`) | `24–28 pt` | ExtraBold/Bold (700–800) · `#174734` |
| **Subkop (H3)** | `18–24 px` (`text-lg`–`text-2xl`) | `12 pt` (regelafstand `1,25`) | `18–20 pt` | Bold (700) · `#174734` of `#1A2420` |
| **Broodtekst** | `16–18 px` (`leading-relaxed` / `1,625`) | `10–11 pt` (regelafstand `1,4–1,5`) | `16–18 pt` *(nooit <14 pt)* | Regular (400) · `#1A2420` |
| **Bijschrift / meta** | `12–14 px` (`text-xs`–`text-sm`) | `8,5–9 pt` | `12–14 pt` | Medium/SemiBold · `#55615C` |

---

## 4. Logo's & Beeldmerken

### 4.1 Beschikbare logobestanden in het project

| Bestand | Resolutie | Formaat / DPI | Grootte | Gebruik |
| :--- | :--- | :--- | :--- | :--- |
| `public/images/logo-dz-official.png` | `608×536 px` | PNG RGBA (transparant) | `197 KB` | Website-header (`Logo.tsx`) & webtoepassingen |
| `public/images/logo-dz.png` | `955×842 px` | PNG RGBA (transparant) | `359 KB` | Hogere-resolutie bronbestand (digitaal/presentaties) |
| `public/downloads/logo-democratisch-zaanstad-schaduw-transparant.png` | `3000×2776 px` | PNG RGBA, 300 DPI | `1,81 MB` | Hoge-resolutie print/presentatie met schaduw (transparant) |
| `public/downloads/logo-democratisch-zaanstad-schaduw-wit.png` | `3000×2776 px` | PNG RGB, 300 DPI | `1,57 MB` | Hoge-resolutie print/Docs op wit |
| `src/app/favicon.ico` | `.ico` | — | `15 KB` | Browser-favicon |

### 4.2 Nog te realiseren logovarianten
- **Vector-bronbestanden (`.svg`, `.eps`, `.ai`, vector-PDF)** voor grootformaat drukwerk (spandoeken, verkiezingsborden, vlaggen): `[ONTBREEKT]` *(huidige 3000 px / 300 DPI PNG is geschikt tot ca. 25 cm breed op drukkwaliteit)*
- **Diapositieve / lichte variant** (voor donkergroene `#174734`, antraciet `#2B2B2B` of donkere foto-achtergronden): `[ONTBREEKT]` *(tot die tijd op donkere vlakken het logo altijd op een wit/crème vlak met afgeronde hoeken plaatsen)*
- **Monochrome / zwart-wit variant** (eenkleurig drukwerk, stempels): `[ONTBREEKT]`
- **Los vierkant beeldmerk / app-icoon** (`512×512 px` zonder ondertekst voor social-avatars & `apple-touch-icon`): `[ONTBREEKT]`

### 4.3 Plaatsing, vrije ruimte & verboden toepassingen
- **Minimale vrije ruimte (clearspace):** Houd rondom het logo altijd minimaal de hoogte van de letters `DZ` uit het logo vrij van tekst, randen en andere grafische elementen.
- **Minimumformaat:** Digitaal minimaal **48 px** hoog (in de website-header: `152×134 px` desktop, `118×104 px` mobiel, bij scrollen vloeiend naar `0,54×`); in drukwerk minimaal **25 mm** breed zodat de ondertekst *"DEMOCRATISCH ZAANSTAD"* leesbaar blijft.
- **Web-schaduw (`Logo.tsx`):** Standaard `drop-shadow(0 8px 16px rgba(23, 71, 52, 0.20))`; compact `drop-shadow(0 1px 2px rgba(23, 71, 52, 0.08))`.
- **Verboden toepassingen:**
  - Nooit uitrekken, pletten, spiegelen of roteren.
  - Nooit herkleuren of losse onderdelen van het beeldmerk verplaatsen/verwijderen.
  - Nooit direct over drukke foto's of donkere achtergronden zonder wit ondervlak (totdat een officiële diapositieve variant bestaat).

---

## 5. Beeldmateriaal, Video & Drukwerk

### 5.1 Portretfoto's (Onze mensen)
- **Beeldverhouding & resolutie:** **3:4** (staand), exact **600 × 800 px**.
- **Formaat & bestandsgrootte:** **WebP** (transparant RGBA) of **JPG**, strikt **onder 400 KB** *(huidige 6 studio-portretten in `public/images/`: `31–77 KB`)*.
- **Uitsnede & headroom:** **15–20% headroom** boven het hoofd, uitgelijnd aan de onderzijde (`object-cover object-bottom`) op het zand-verloop `#EDE8E0 → #DFD8CC`, zodat functielabels bovenin het portret het gezicht nooit bedekken.

### 5.2 Hero-banners, nieuws- & sfeerfoto's
- **Brede hero-banners:** Streefspec **2400 × 900 tot 2400 × 1000 px** (of **1920 × 1080 px** / **2048 × 1218 px**), **JPG of WebP onder 600 KB**. *(Huidige hero: `public/images/hero-zaanstad.webp` op `2048×1218 px`, `238 KB`, met `hero-zaanstad.jpg` op `339 KB` voor Open Graph / social previews.)*
- **Nieuws-, wijk- en sfeerfoto's (web):** Meest gangbare webstandaard — **16:10** of **16:9**, minimaal `1200 px` breed, **WebP of JPG ≤ 400 KB** (max. `600 KB` voor grote banners).
- **AI-gegenereerde beelden:** **Toegestaan** voor algemene sfeerbeelden en illustraties (zoals symbolische wijk- of themabeelden). Gebruik AI **nooit** om echte personen, raadsleden of misleidende nieuwsgebeurtenissen te vervalsen.
- **Beeldhygiëne:** Verwijder ongebruikte of verouderde afbeeldingen uit `public/images/` om de repository en builds schoon te houden. Zorg bij eigen wijkfoto's met herkenbare inwoners voor toestemming (AVG/portretrecht).

### 5.3 Video & YouTube
- **Formaten:**
  - Horizontaal (YouTube, website, presentaties): **16:9** (`1920×1080 px` Full HD of `3840×2160 px` 4K, 25/30 fps).
  - Verticaal (YouTube Shorts, Instagram Reels, TikTok, WhatsApp-status): **9:16** (`1080×1920 px`).
- **Ondertiteling (verplicht voor toegankelijkheid):** **Witte vette tekst zonder achtergrondbalkje** (`Plus Jakarta Sans` Bold/ExtraBold, `#FFFFFF`, met subtiele donkere slagschaduw of dunne donkere rand voor optimale leesbaarheid op lichte achtergronden).
- **Intro & outro:** **Geen vaste intro of outro voor nu** — begin direct met de inhoud om kijkers vast te houden.
- **YouTube-thumbnails:** `1280×720 px` (16:9), herkenbare Zaanse foto of portret met grote vette witte tekst en subtiel DZ Groen (`#174734`) / DZ Oranje (`#FE5000`) accent.

### 5.4 Professioneel drukwerk (hoge kwaliteit)
- **Kleurmodus:** **CMYK** (`PSO Coated v3` of `ISO Coated v2`), aangevuld met **Pantone-steunkleuren** (**Pantone Groen 567 C** en **Pantone Orange 021 C**) indien de drukkerij PMS ondersteunt.
- **Resolutie:** Minimaal **300 DPI** op 100% eindformaat voor alle foto's en rasterafbeeldingen; tekst en (zodra beschikbaar) logo altijd als **vector**.
- **Bestandsformaat:** Drukklaar PDF volgens **PDF/X-4** *(aanbevolen standaard; ondersteunt transparantie en kleurprofielen)* of **PDF/X-1a** *(wanneer een drukkerij strikt platgemaakte PDF vereist)*.
- **Afloop (bleed):** **3 mm** rondom op alle aflopende kleurvlakken en foto's.
- **Veiligheidsmarge:** Minimaal **5 mm** binnen de snijlijn voor alle tekst, logo's, QR-codes en belangrijke beeldonderdelen.
- **Zwarte broodtekst in drukwerk:** Gebruik voor kleine druktekst (≤12 pt) enkelvoudig zwart (`C0 M0 Y0 K95` of `K100`) om pasfouten te voorkomen; gebruik rijke CMYK-waarden alleen voor koppen en kleurvlakken.

---

## 6. UI-componenten, Lay-out & Google-applicaties

### 6.1 Website-architectuur & componenten
- **Stack:** Next.js 16 (App Router + Turbopack), React 19, TypeScript, Tailwind CSS v4, Lucide Icons, Sanity CMS (`/studio`).
- **Belangrijkste componenten:** `Header.tsx`, `Logo.tsx`, `Hero.tsx`, `NewsCarousel.tsx`, `PrioritiesGrid.tsx`, `MemberCarousel.tsx`, `SocialWhatsAppSection.tsx`, `StandpuntenClient.tsx`, `WordLidForm.tsx`, `ContactForm.tsx`, `FaqAccordion.tsx`, `Footer.tsx`.
- **Grids & ritme:**
  - Containers: `max-w-7xl` (hoofdlagen, header, hero, footer), `max-w-6xl` (Standpunten, hero-banners), `max-w-4xl` (formulieren, artikelen, FAQ).
  - Consistent top-inspringmoment op **alle** pagina's (incl. frontpage): **184 px** desktop / **138 px** mobiel (`pt-[82px] sm:pt-[104px]` + `pt-14 sm:pt-20`).
  - Afrondingen: `rounded-xl` (knoppen/inputs), `rounded-2xl` (kaarten/banners), `rounded-3xl` (hoofdkaders/foto's), `rounded-full` (badges/vinkjes).
- **Knoppen:**
  - Primair: `#174734` achtergrond, witte vette tekst → hover `#0F3325` of `#FE5000`.
  - Secundair outline (o.a. kernen-knoppen, Word lid / Contact op Onze mensen): `border-2 border-[#174734] bg-white text-[#174734]` → hover `border-[#FE5000] bg-[#FE5000] text-white`.
- **Animaties & toegankelijkheid:**
  - Vloeiende header-logo scroll-schaal (`1,0 → 0,54` over `140 px`), respect voor `prefers-reduced-motion`, WCAG 2.1 AA focus-kaders (`3px solid #FE5000`).
  - Progressieve verbetering: kern-interacties werken zonder verplichte client-side JS (pure CSS `:has()` tabs, native `<details>`/`<summary>` FAQ, native HTML `<form method="POST">` met server-side validatie en rate-limiting).

### 6.2 Concrete gebruiksregels voor alle Google-applicaties

- **Google Docs (brieven, nota's, persberichten, raadsstukken):**
  - Pagina-instelling A4, marges 2,0–2,5 cm. Lettertype: `Plus Jakarta Sans` (koppen `#174734` Bold/ExtraBold, broodtekst `#1A2420` 10–11 pt, regelafstand `1,45`).
  - Briefhoofd: officieel logo (`logo-democratisch-zaanstad-schaduw-wit.png` of transparant op wit) linksboven (ca. 35 mm breed) + dunne scheidingslijn in `#174734` of accentlijn in `#FE5000`.
  - Voettekst: `Democratisch Zaanstad · Gewoon Gezond Verstand · Postbus 1420, 1500 AK Zaandam · info@democratischzaanstad.nl` in `8,5 pt` `#55615C`.
  - Uitgelichte kaderblokken: achtergrond `#F6F3EE` met linker rand `3 pt` in `#FE5000`.

- **Google Slides (presentaties, ALV, inspraakavonden):**
  - Formaat **16:9 breedbeeld**, lettertype `Plus Jakarta Sans`.
  - **Titel- en scheidingsdia's:** achtergrond `#174734`, witte koptekst (ExtraBold), subtiele lijn of label in `#FE5000`, logo op wit kaartje/hoekvlak.
  - **Inhoudsdia's:** achtergrond `#FFFFFF` of `#F6F3EE`, kop in `#174734` (`24–28 pt`), maximaal 4–5 korte bullets in `#1A2420` (`16–18 pt`, nooit kleiner dan `14 pt`), oranje vinkjes/iconen `#FE5000`.

- **Google Forms (enquêtes, aanmeldingen, peilingen):**
  - Themakleur `#174734`, achtergrondtint `#F6F3EE`, lettertype `Plus Jakarta Sans`.
  - Kopbanner op `1600 × 400 px` (rustige Zaanse foto of `#174734` vlak met logo op wit kader en duidelijke titel).
  - Voeg bij elke uitvraag van persoonsgegevens een korte AVG-toelichting toe met verwijzing naar `info@democratischzaanstad.nl`.

- **Google Sheets (begrotingen, planningen, leden-/actielijsten):**
  - Koprij: achtergrond `#174734`, witte vette tekst (`Plus Jakarta Sans` Bold, 10 pt), rij blokkeren (*Weergave → Vastzetten*).
  - Gegevensrijen: afwisselend `#FFFFFF` en `#F6F3EE` (zebra-arcering), tekst `#1A2420`.
  - Totaalrijen: lichtgroene tint (`#E8EFEA`) met vet `#174734`; aandachtspunten/overschrijdingen markeren met `#FE5000`.

- **Google Drive (centrale structuur & bestandsnamen):**
  - Vaste hoofdmap-indeling:
    - `01_Logos` *(web, 300 DPI print, toekomstige vectoren)*
    - `02_Portretten` *(600×800 px WebP/JPG per fractie-/bestuurslid)*
    - `03_Fotobank` *(gesorteerd per dorp/wijk en thema)*
    - `04_Sjablonen` *(Docs, Slides, Forms, Sheets)*
    - `05_Drukwerk` *(PDF/X-4 bestanden voor flyers, posters, folders)*
    - `06_Video` *(16:9 YouTube, 9:16 Shorts/Reels, thumbnails)*
  - Bestandsnaamgeving: `JJJJ-MM-DD_onderwerp_kanaal-of-formaat_v1.ext` (kleine letters, geen spaties of vreemde tekens, bijv. `2026-11-27_flyer-westzaan_a5-pdfx4_v1.pdf`).

- **Google Sites (interne kennisbank of tijdelijke campagnepagina's):**
  - Gebruik exact hetzelfde kleurenpalet (`#174734`, `#FE5000`, `#F6F3EE`, `#FFFFFF`), lettertype `Plus Jakarta Sans` en dezelfde logo- en fotoregelementen als de hoofdwebsite.

- **YouTube:**
  - Zie sectie 5.3 voor videoformaat (`16:9` / `9:16`), ondertiteling (witte vette tekst zonder balkje), geen intro/outro en thumbnails. Kanaal-URL: `[ONTBREEKT]`.

- **Google Maps (Bedrijfsprofiel / Fractiekantoor):**
  - Naam: `Democratisch Zaanstad` · Adres: `Stadhuisplein 100, 1506 MZ Zaandam` · Profielfoto: officieel logo op wit · Omslagfoto: Zaanstad-panoramafoto.
  - Openingstijden / fractiespreekuur: `[ONTBREEKT]`.

- **Google AI-tools (Gemini, Gemini Gems & Antigravity):**
  - In Antigravity geldt `.agents/rules/huisstijl.md` automatisch bij elke opdracht.
  - Gebruik in **Gemini / Gemini Gems** als vaste systeem-instructie:
    > *"Je schrijft en ontwerpt voor Democratisch Zaanstad ('Gewoon Gezond Verstand'). Gebruik altijd de volledige partijnaam Democratisch Zaanstad (niet 'DZ'), schrijf op B1-niveau, informeel maar respectvol (je/jij), en spreek over 'dorpen en wijken' in Zaanstad. Gebruik uitsluitend het kleurenpalet #174734 (DZ Groen), #FE5000 (DZ Oranje accent, nooit voor kleine broodtekst), #F6F3EE (Warm Beige), #FFFFFF en #1A2420. Gebruik Plus Jakarta Sans voor documenten/presentaties. Vul nooit ontbrekende contact- of socialgegevens op eigen houtje in."*

---

## 7. Tone of Voice & Redactieregels

### 7.1 Aanspreekvorm & naamgeving
- **Aanspreekvorm:** **Informeel maar respectvol (`je / jij / jouw`)** — dichtbij, gelijkwaardig en toegankelijk voor jong en oud, zonder tutoyeren te laten doorslaan naar slordigheid. *(Volledig gelijkgetrokken op de gehele website.)*
- **Partijnaam:** Schrijf altijd voluit **Democratisch Zaanstad** (gebruik de afkorting *DZ* niet in lopende teksten).
- **Gebiedsaanduiding:** Spreek in teksten over **dorpen en wijken** in Zaanstad (en benoem bij het kernoverzicht alle 7 kernen op alfabetische volgorde).

### 7.2 Schrijfstijl, taalniveau & opmaak
- **Taalniveau:** **B1** — helder, actief en begrijpelijk Nederlands met korte zinnen (streef naar max. 15–20 woorden per zin) en scanbare alinea's met tussenkopjes en opsommingen.
- **Toon:** Nuchter, betrokken, eerlijk, daadkrachtig en oplossingsgericht — met dossierkennis, maar zonder ambtelijk jargon of Haagse politieke retoriek.
- **Notaties:**
  - Datums voluit Nederlands: `27 november 2026`
  - Bedragen: `€ 30,00` (euroteken, spatie, komma)
- **Emoji's:**
  - **Niet** op de website, in officiële brieven, raadsstukken, persberichten of drukwerk.
  - **Beperkt en functioneel** toegestaan op WhatsApp en sociale media (max. 1–2 per bericht, geen rijen emoji's).
- **Standaard ondertekening (e-mails & brieven):**
  - Vanuit de fractie: *"Met vriendelijke groet, Fractie Democratisch Zaanstad"*
  - Vanuit het bestuur: *"Met vriendelijke groet, Bestuur Democratisch Zaanstad"*
  - Persoonlijk namens een lid: *"Met vriendelijke groet, [Voor- en achternaam], [Functie] Democratisch Zaanstad"*

### 7.3 Do's & Don'ts
- **Do's:**
  - Begin met de kern van de boodschap: wat merken inwoners in hun eigen dorp of wijk?
  - Onderbouw standpunten concreet met lokale voorbeelden en dossierkennis.
  - Voeg altijd beschrijvende alt-teksten toe bij foto's en ondertiteling bij elke video.
- **Don'ts:**
  - Geen ambtelijk jargon (*"beleidsmatige optimalisatie"*, *"integrale afweging"*) — zeg gewoon wat er gebeurt.
  - Geen persoonlijke aanvallen: blijf stevig op de inhoud en respectvol op de persoon.
  - Gebruik nooit de afkorting *DZ* in lopende tekst en plaats nooit oranje tekst (`#FE5000`) als kleine broodtekst op wit of beige.
