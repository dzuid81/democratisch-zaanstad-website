export interface SocialLinks {
  facebook?: string;
  instagram?: string;
  x?: string;
  linkedin?: string;
  youtube?: string;
  toonWhatsApp?: boolean;
  whatsappKanaal?: string;
  whatsappNummer?: string;
}

export interface Nieuwsbericht {
  _id: string;
  titel: string;
  slug: string;
  datum: string; // ISO date string YYYY-MM-DD
  categorie: string;
  afbeelding: string;
  afbeeldingAlt: string;
  samenvatting: string;
  inhoud: string[]; // Paragraphs for fallback / simple rendering
  portableInhoud?: unknown[]; // Sanity PortableText blocks when connected
  auteur?: string;
  isFallbackToDutch?: boolean;
}

export interface Standpunt {
  _id: string;
  thema: string;
  slug: string;
  korteSamenvatting: string;
  uitgebreideTekst: string[];
  kernpunten: string[];
  quote?: string;
  volgorde: number;
  isFallbackToDutch?: boolean;
}

export interface WijkStandpunt {
  id: string;
  wijk: string;
  samenvatting: string;
  speerpunten: string[];
  isFallbackToDutch?: boolean;
}

export type FunctieLabel =
  | "Bestuur"
  | "Lijsttrekker"
  | "Fractievoorzitter"
  | "Raadslid"
  | "Duoraadslid"
  | "Fractiemedewerker"
  | "Steunfractielid"
  | "Wethouderskandidaat";

export interface Lid {
  _id: string;
  naam: string;
  slug: string;
  portretfoto: string;
  functielabels: FunctieLabel[];
  portefeuille: string;
  email: string;
  socials?: {
    linkedin?: string;
    x?: string;
    facebook?: string;
    instagram?: string;
  };
  biografie: string[];
  quote?: string;
  woonplaats?: string;
  volgorde: number;
  isFallbackToDutch?: boolean;
}

export interface FaqItem {
  _id: string;
  vraag: string;
  antwoord: string;
  volgorde: number;
  isFallbackToDutch?: boolean;
}

export interface BannerContent {
  titel: string;
  tekst: string;
  linkTekst: string;
  linkUrl: string;
}

export interface SiteInstellingen {
  partijnaam: string;
  slogan: string;
  email: string;
  opzegEmail: string;
  adres: string;
  postbus: string;
  verkiezingsprogrammaPdfUrl: string;
  verkiezingsprogrammaTitel: string;
  socials: SocialLinks;
  linkerBanner: BannerContent;
  rechterBanner: BannerContent;
  isFallbackToDutch?: boolean;
}
