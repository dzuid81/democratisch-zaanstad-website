import type { Locale } from "@/i18n/config";

export function getSiteInstellingenQuery(locale: Locale): string {
  if (locale === "en") {
    return `*[_type == "siteInstellingen"][0]{
      partijnaam,
      "slogan": coalesce(slogan_en, "Simply Common Sense"),
      email,
      opzegEmail,
      adres,
      postbus,
      "verkiezingsprogrammaPdfUrl": coalesce(verkiezingsprogrammaPdf.asset->url, verkiezingsprogrammaPdfUrl),
      socials,
      "linkerBanner": {
        "titel": coalesce(linkerBanner_en.titel, linkerBanner.titel),
        "tekst": coalesce(linkerBanner_en.tekst, linkerBanner.tekst),
        "linkTekst": coalesce(linkerBanner_en.linkTekst, linkerBanner.linkTekst),
        "linkUrl": linkerBanner.linkUrl
      },
      "rechterBanner": {
        "titel": coalesce(rechterBanner_en.titel, rechterBanner.titel),
        "tekst": coalesce(rechterBanner_en.tekst, rechterBanner.tekst),
        "linkTekst": coalesce(rechterBanner_en.linkTekst, rechterBanner.linkTekst),
        "linkUrl": rechterBanner.linkUrl
      },
      "isFallbackToDutch": !defined(linkerBanner_en.titel)
    }`;
  }

  return `*[_type == "siteInstellingen"][0]{
    partijnaam,
    slogan,
    email,
    opzegEmail,
    adres,
    postbus,
    "verkiezingsprogrammaPdfUrl": coalesce(verkiezingsprogrammaPdf.asset->url, verkiezingsprogrammaPdfUrl),
    socials,
    linkerBanner,
    rechterBanner
  }`;
}

/**
 * Lichtgewicht lijst-query (zonder volledige artikeltekst) zodat de Next.js Data Cache
 * ruim onder de 2 MB blijft (~250 KB bij 369+ berichten) voor zowel NL als EN.
 */
export function getNieuwsQuery(locale: Locale): string {
  if (locale === "en") {
    return `*[_type == "nieuwsbericht"] | order(datum desc) {
      _id,
      "titel": coalesce(titel_en, titel),
      "slug": slug.current,
      datum,
      categorie,
      "afbeelding": afbeelding.asset->url,
      "afbeeldingAlt": coalesce(afbeeldingAlt_en, afbeelding.alt, titel_en, titel),
      "samenvatting": coalesce(samenvatting_en, samenvatting),
      auteur,
      "isFallbackToDutch": !defined(titel_en)
    }`;
  }

  return `*[_type == "nieuwsbericht"] | order(datum desc) {
    _id,
    titel,
    "slug": slug.current,
    datum,
    categorie,
    "afbeelding": afbeelding.asset->url,
    "afbeeldingAlt": coalesce(afbeelding.alt, titel),
    samenvatting,
    auteur
  }`;
}

export function getRecentNieuwsQuery(locale: Locale, limit: number): string {
  const safeLimit = Math.max(1, Math.floor(limit));
  if (locale === "en") {
    return `*[_type == "nieuwsbericht"] | order(datum desc)[0...${safeLimit}] {
      _id,
      "titel": coalesce(titel_en, titel),
      "slug": slug.current,
      datum,
      categorie,
      "afbeelding": afbeelding.asset->url,
      "afbeeldingAlt": coalesce(afbeeldingAlt_en, afbeelding.alt, titel_en, titel),
      "samenvatting": coalesce(samenvatting_en, samenvatting),
      auteur,
      "isFallbackToDutch": !defined(titel_en)
    }`;
  }

  return `*[_type == "nieuwsbericht"] | order(datum desc)[0...${safeLimit}] {
    _id,
    titel,
    "slug": slug.current,
    datum,
    categorie,
    "afbeelding": afbeelding.asset->url,
    "afbeeldingAlt": coalesce(afbeelding.alt, titel),
    samenvatting,
    auteur
  }`;
}

export function getNieuwsSearchIndexQuery(locale: Locale): string {
  if (locale === "en") {
    return `*[_type == "nieuwsbericht"] | order(datum desc) {
      _id,
      "titel": coalesce(titel_en, titel),
      "slug": slug.current,
      datum,
      categorie,
      "samenvatting": coalesce(samenvatting_en, samenvatting),
      auteur,
      "tekst": coalesce(pt::text(inhoud_en), pt::text(inhoud))
    }`;
  }

  return `*[_type == "nieuwsbericht"] | order(datum desc) {
    _id,
    titel,
    "slug": slug.current,
    datum,
    categorie,
    samenvatting,
    auteur,
    "tekst": pt::text(inhoud)
  }`;
}

export function getNieuwsBySlugQuery(locale: Locale): string {
  if (locale === "en") {
    return `*[_type == "nieuwsbericht" && slug.current == $slug][0] {
      _id,
      "titel": coalesce(titel_en, titel),
      "slug": slug.current,
      datum,
      categorie,
      "afbeelding": afbeelding.asset->url,
      "afbeeldingAlt": coalesce(afbeeldingAlt_en, afbeelding.alt, titel_en, titel),
      "samenvatting": coalesce(samenvatting_en, samenvatting),
      "portableInhoud": coalesce(inhoud_en, inhoud)[]{
        ...,
        _type == "image" => {
          ...,
          "url": asset->url
        }
      },
      auteur,
      "isFallbackToDutch": !defined(titel_en) || !defined(inhoud_en)
    }`;
  }

  return `*[_type == "nieuwsbericht" && slug.current == $slug][0] {
    _id,
    titel,
    "slug": slug.current,
    datum,
    categorie,
    "afbeelding": afbeelding.asset->url,
    "afbeeldingAlt": coalesce(afbeelding.alt, titel),
    samenvatting,
    "portableInhoud": inhoud[]{
      ...,
      _type == "image" => {
        ...,
        "url": asset->url
      }
    },
    auteur
  }`;
}

export function getStandpuntenQuery(locale: Locale): string {
  if (locale === "en") {
    return `*[_type == "standpunt"] | order(volgorde asc) {
      _id,
      "thema": coalesce(thema_en, thema),
      "slug": slug.current,
      "korteSamenvatting": coalesce(korteSamenvatting_en, korteSamenvatting),
      "uitgebreideTekstBlocks": coalesce(uitgebreideTekst_en, uitgebreideTekst),
      "kernpunten": coalesce(kernpunten_en, kernpunten),
      "quote": coalesce(quote_en, quote),
      volgorde,
      "isFallbackToDutch": !defined(thema_en) || !defined(uitgebreideTekst_en)
    }`;
  }

  return `*[_type == "standpunt"] | order(volgorde asc) {
    _id,
    thema,
    "slug": slug.current,
    korteSamenvatting,
    "uitgebreideTekstBlocks": uitgebreideTekst,
    kernpunten,
    quote,
    volgorde
  }`;
}

export function getKernStandpuntenQuery(locale: Locale): string {
  if (locale === "en") {
    return `*[_type == "kernStandpunt"] | order(wijk asc) {
      "id": coalesce(slug.current, _id),
      wijk,
      "samenvatting": coalesce(samenvatting_en, samenvatting),
      "speerpunten": coalesce(speerpunten_en, speerpunten),
      "isFallbackToDutch": !defined(samenvatting_en)
    }`;
  }

  return `*[_type == "kernStandpunt"] | order(wijk asc) {
    "id": coalesce(slug.current, _id),
    wijk,
    samenvatting,
    speerpunten
  }`;
}

export function getLedenQuery(locale: Locale): string {
  if (locale === "en") {
    return `*[_type == "lid"] | order(volgorde asc) {
      _id,
      naam,
      "slug": slug.current,
      "portretfoto": portretfoto.asset->url,
      functielabels,
      "portefeuille": coalesce(portefeuille_en, portefeuille),
      email,
      socials,
      "biografieBlocks": coalesce(biografie_en, biografie),
      "quote": coalesce(quote_en, quote),
      woonplaats,
      volgorde,
      "isFallbackToDutch": !defined(biografie_en)
    }`;
  }

  return `*[_type == "lid"] | order(volgorde asc) {
    _id,
    naam,
    "slug": slug.current,
    "portretfoto": portretfoto.asset->url,
    functielabels,
    portefeuille,
    email,
    socials,
    "biografieBlocks": biografie,
    quote,
    woonplaats,
    volgorde
  }`;
}

export function getLidBySlugQuery(locale: Locale): string {
  if (locale === "en") {
    return `*[_type == "lid" && slug.current == $slug][0] {
      _id,
      naam,
      "slug": slug.current,
      "portretfoto": portretfoto.asset->url,
      functielabels,
      "portefeuille": coalesce(portefeuille_en, portefeuille),
      email,
      socials,
      "biografieBlocks": coalesce(biografie_en, biografie),
      "quote": coalesce(quote_en, quote),
      woonplaats,
      volgorde,
      "isFallbackToDutch": !defined(biografie_en)
    }`;
  }

  return `*[_type == "lid" && slug.current == $slug][0] {
    _id,
    naam,
    "slug": slug.current,
    "portretfoto": portretfoto.asset->url,
    functielabels,
    portefeuille,
    email,
    socials,
    "biografieBlocks": biografie,
    quote,
    woonplaats,
    volgorde
  }`;
}

export function getFaqQuery(locale: Locale): string {
  if (locale === "en") {
    return `*[_type == "faq"] | order(volgorde asc) {
      _id,
      "vraag": coalesce(vraag_en, vraag),
      "antwoord": coalesce(antwoord_en, antwoord),
      volgorde,
      "isFallbackToDutch": !defined(vraag_en)
    }`;
  }

  return `*[_type == "faq"] | order(volgorde asc) {
    _id,
    vraag,
    antwoord,
    volgorde
  }`;
}

// Backwards-compatible exports (default NL)
export const SITE_INSTELLINGEN_QUERY = getSiteInstellingenQuery("nl");
export const NIEUWS_QUERY = getNieuwsQuery("nl");
export const NIEUWS_SEARCH_INDEX_QUERY = getNieuwsSearchIndexQuery("nl");
export const NIEUWS_BY_SLUG_QUERY = getNieuwsBySlugQuery("nl");
export const STANDPUNTEN_QUERY = getStandpuntenQuery("nl");
export const KERN_STANDPUNTEN_QUERY = getKernStandpuntenQuery("nl");
export const LEDEN_QUERY = getLedenQuery("nl");
export const LID_BY_SLUG_QUERY = getLidBySlugQuery("nl");
export const FAQ_QUERY = getFaqQuery("nl");
