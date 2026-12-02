export const SITE_INSTELLINGEN_QUERY = `*[_type == "siteInstellingen"][0]{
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

export const NIEUWS_QUERY = `*[_type == "nieuwsbericht"] | order(datum desc) {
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

export const NIEUWS_SEARCH_INDEX_QUERY = `*[_type == "nieuwsbericht"] | order(datum desc) {
  _id,
  titel,
  "slug": slug.current,
  datum,
  categorie,
  samenvatting,
  auteur,
  "tekst": pt::text(inhoud)
}`;

export const NIEUWS_BY_SLUG_QUERY = `*[_type == "nieuwsbericht" && slug.current == $slug][0] {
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

export const STANDPUNTEN_QUERY = `*[_type == "standpunt"] | order(volgorde asc) {
  _id,
  thema,
  "slug": slug.current,
  korteSamenvatting,
  "uitgebreideTekstBlocks": uitgebreideTekst,
  kernpunten,
  quote,
  volgorde
}`;

export const KERN_STANDPUNTEN_QUERY = `*[_type == "kernStandpunt"] | order(wijk asc) {
  "id": coalesce(slug.current, _id),
  wijk,
  samenvatting,
  speerpunten
}`;

export const LEDEN_QUERY = `*[_type == "lid"] | order(volgorde asc) {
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

export const LID_BY_SLUG_QUERY = `*[_type == "lid" && slug.current == $slug][0] {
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

export const FAQ_QUERY = `*[_type == "faq"] | order(volgorde asc) {
  _id,
  vraag,
  antwoord,
  volgorde
}`;
