import {
  mockFaqItems,
  mockLeden,
  mockNieuwsberichten,
  mockSiteInstellingen,
  mockStandpunten,
  mockWijkStandpunten,
} from "@/data/mockData";
import type {
  FaqItem,
  Lid,
  Nieuwsbericht,
  SiteInstellingen,
  Standpunt,
  WijkStandpunt,
} from "@/types/content";
import { client } from "./client";
import {
  FAQ_QUERY,
  KERN_STANDPUNTEN_QUERY,
  LEDEN_QUERY,
  LID_BY_SLUG_QUERY,
  NIEUWS_BY_SLUG_QUERY,
  NIEUWS_QUERY,
  NIEUWS_SEARCH_INDEX_QUERY,
  SITE_INSTELLINGEN_QUERY,
  STANDPUNTEN_QUERY,
} from "./queries";

interface PortableBlock {
  _type?: string;
  children?: { text?: string }[];
}

export interface SearchNieuwsHit {
  _id: string;
  titel: string;
  slug: string;
  datum: string;
  categorie: string;
  samenvatting: string;
  auteur?: string;
}

export interface SearchStandpuntHit {
  _id: string;
  thema: string;
  slug: string;
  korteSamenvatting: string;
}

export interface SearchLidHit {
  _id: string;
  naam: string;
  slug: string;
  portefeuille: string;
}

export interface SiteSearchResult {
  query: string;
  standpunten: SearchStandpuntHit[];
  nieuws: SearchNieuwsHit[];
  leden: SearchLidHit[];
  totals: {
    standpunten: number;
    nieuws: number;
    leden: number;
    all: number;
  };
}

interface NieuwsSearchIndexDoc extends SearchNieuwsHit {
  tekst?: string;
}

function portableBlocksToParagraphs(blocks: unknown): string[] {
  if (!Array.isArray(blocks)) return [];
  return (blocks as PortableBlock[])
    .filter((b) => b?._type === "block" && Array.isArray(b.children))
    .map((b) => (b.children || []).map((c) => c.text || "").join("").trim())
    .filter(Boolean);
}

/**
 * Normaliseert tekst voor zoeken: kleine letters, accenten/diakritische tekens weg
 * (Juliette == Juliëtte), en leestekens/koppeltekens gelijkgetrokken naar spaties.
 */
function normalizeSearchText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[-–—_/]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenizeQuery(rawQuery: string): string[] {
  return normalizeSearchText(rawQuery)
    .split(" ")
    .filter((t) => t.length > 0);
}

export async function getSiteInstellingen(): Promise<SiteInstellingen> {
  if (!client) return mockSiteInstellingen;
  try {
    const data = await client.fetch<Partial<SiteInstellingen> | null>(
      SITE_INSTELLINGEN_QUERY,
      {},
      { next: { revalidate: 60 } }
    );
    if (!data) return mockSiteInstellingen;
    return {
      ...mockSiteInstellingen,
      ...data,
      socials: { ...mockSiteInstellingen.socials, ...(data.socials || {}) },
      linkerBanner: {
        ...mockSiteInstellingen.linkerBanner,
        ...(data.linkerBanner || {}),
      },
      rechterBanner: {
        ...mockSiteInstellingen.rechterBanner,
        ...(data.rechterBanner || {}),
      },
    };
  } catch {
    return mockSiteInstellingen;
  }
}

export async function getNieuwsberichten(): Promise<Nieuwsbericht[]> {
  if (!client) return mockNieuwsberichten;
  try {
    const data = await client.fetch<Array<Omit<Nieuwsbericht, "inhoud">>>(
      NIEUWS_QUERY,
      {},
      { next: { revalidate: 60 } }
    );
    if (!data || data.length === 0) return mockNieuwsberichten;
    return data.map((item) => ({
      ...item,
      afbeelding: item.afbeelding || "/images/zaandam-centrum.jpg",
      afbeeldingAlt: item.afbeeldingAlt || item.titel,
      inhoud: [],
    }));
  } catch {
    return mockNieuwsberichten;
  }
}

async function getNieuwsZoekIndex(): Promise<NieuwsSearchIndexDoc[]> {
  const fallback: NieuwsSearchIndexDoc[] = mockNieuwsberichten.map((n) => ({
    _id: n._id,
    titel: n.titel,
    slug: n.slug,
    datum: n.datum,
    categorie: n.categorie,
    samenvatting: n.samenvatting,
    auteur: n.auteur,
    tekst: n.inhoud.join(" "),
  }));
  if (!client) return fallback;
  try {
    const data = await client.fetch<NieuwsSearchIndexDoc[]>(
      NIEUWS_SEARCH_INDEX_QUERY,
      {},
      { next: { revalidate: 60 } }
    );
    if (!data || data.length === 0) return fallback;
    return data;
  } catch {
    return fallback;
  }
}

export async function searchSiteContent(
  rawQuery: string,
  limits?: { standpunten?: number; nieuws?: number; leden?: number }
): Promise<SiteSearchResult> {
  const query = rawQuery.trim();
  const tokens = tokenizeQuery(query);
  const fullNorm = normalizeSearchText(query);

  const [standpunten, nieuwsIndex, leden] = await Promise.all([
    getStandpunten(),
    getNieuwsZoekIndex(),
    getLeden(),
  ]);

  if (tokens.length === 0) {
    const defaultStandpunten = standpunten.slice(0, limits?.standpunten ?? 4).map((s) => ({
      _id: s._id,
      thema: s.thema,
      slug: s.slug,
      korteSamenvatting: s.korteSamenvatting,
    }));
    const defaultNieuws = nieuwsIndex.slice(0, limits?.nieuws ?? 4).map((n) => ({
      _id: n._id,
      titel: n.titel,
      slug: n.slug,
      datum: n.datum,
      categorie: n.categorie,
      samenvatting: n.samenvatting,
      auteur: n.auteur,
    }));
    return {
      query: "",
      standpunten: defaultStandpunten,
      nieuws: defaultNieuws,
      leden: [],
      totals: {
        standpunten: defaultStandpunten.length,
        nieuws: defaultNieuws.length,
        leden: 0,
        all: defaultStandpunten.length + defaultNieuws.length,
      },
    };
  }

  const matchedStandpunten = standpunten
    .map((s) => {
      const themaNorm = normalizeSearchText(s.thema);
      const samNorm = normalizeSearchText(s.korteSamenvatting);
      const restNorm = normalizeSearchText(
        `${s.kernpunten.join(" ")} ${s.uitgebreideTekst.join(" ")}`
      );
      const combined = `${themaNorm} ${samNorm} ${restNorm}`;
      if (!tokens.every((t) => combined.includes(t))) return null;

      let score = 0;
      if (themaNorm.includes(fullNorm)) score += 30;
      for (const t of tokens) {
        if (themaNorm.includes(t)) score += 10;
        if (samNorm.includes(t)) score += 5;
        if (restNorm.includes(t)) score += 2;
      }
      return {
        score,
        item: {
          _id: s._id,
          thema: s.thema,
          slug: s.slug,
          korteSamenvatting: s.korteSamenvatting,
        },
      };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.item);

  const matchedNieuws = nieuwsIndex
    .map((n) => {
      const titelNorm = normalizeSearchText(n.titel || "");
      const catNorm = normalizeSearchText(n.categorie || "");
      const autNorm = normalizeSearchText(n.auteur || "");
      const samNorm = normalizeSearchText(n.samenvatting || "");
      const tekstNorm = normalizeSearchText(n.tekst || "");
      const combined = `${titelNorm} ${catNorm} ${autNorm} ${samNorm} ${tekstNorm}`;
      if (!tokens.every((t) => combined.includes(t))) return null;

      let score = 0;
      if (titelNorm.includes(fullNorm)) score += 40;
      if (samNorm.includes(fullNorm)) score += 15;
      for (const t of tokens) {
        if (titelNorm.includes(t)) score += 12;
        if (catNorm.includes(t) || autNorm.includes(t)) score += 6;
        if (samNorm.includes(t)) score += 5;
        if (tekstNorm.includes(t)) score += 2;
      }
      return {
        score,
        datum: n.datum || "",
        item: {
          _id: n._id,
          titel: n.titel,
          slug: n.slug,
          datum: n.datum,
          categorie: n.categorie,
          samenvatting: n.samenvatting,
          auteur: n.auteur,
        },
      };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null)
    .sort((a, b) => b.score - a.score || b.datum.localeCompare(a.datum))
    .map((entry) => entry.item);

  const matchedLeden = leden
    .map((l) => {
      const naamNorm = normalizeSearchText(l.naam || "");
      const restNorm = normalizeSearchText(
        `${l.portefeuille || ""} ${(l.functielabels || []).join(" ")} ${(l.biografie || []).join(" ")}`
      );
      const combined = `${naamNorm} ${restNorm}`;
      if (!tokens.every((t) => combined.includes(t))) return null;

      let score = 0;
      if (naamNorm.includes(fullNorm)) score += 30;
      for (const t of tokens) {
        if (naamNorm.includes(t)) score += 10;
        if (restNorm.includes(t)) score += 3;
      }
      return {
        score,
        item: {
          _id: l._id,
          naam: l.naam,
          slug: l.slug,
          portefeuille: l.portefeuille,
        },
      };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.item);

  const standpuntenSlice =
    limits?.standpunten !== undefined
      ? matchedStandpunten.slice(0, limits.standpunten)
      : matchedStandpunten;
  const nieuwsSlice =
    limits?.nieuws !== undefined
      ? matchedNieuws.slice(0, limits.nieuws)
      : matchedNieuws;
  const ledenSlice =
    limits?.leden !== undefined ? matchedLeden.slice(0, limits.leden) : matchedLeden;

  return {
    query,
    standpunten: standpuntenSlice,
    nieuws: nieuwsSlice,
    leden: ledenSlice,
    totals: {
      standpunten: matchedStandpunten.length,
      nieuws: matchedNieuws.length,
      leden: matchedLeden.length,
      all: matchedStandpunten.length + matchedNieuws.length + matchedLeden.length,
    },
  };
}

export async function getNieuwsberichtBySlug(
  slug: string
): Promise<Nieuwsbericht | null> {
  if (!client) {
    return mockNieuwsberichten.find((item) => item.slug === slug) ?? null;
  }
  try {
    const item = await client.fetch<
      (Nieuwsbericht & { portableInhoud?: unknown[] }) | null
    >(NIEUWS_BY_SLUG_QUERY, { slug }, { next: { revalidate: 60 } });
    if (!item) {
      return mockNieuwsberichten.find((n) => n.slug === slug) ?? null;
    }
    return {
      ...item,
      afbeelding: item.afbeelding || "/images/zaandam-centrum.jpg",
      afbeeldingAlt: item.afbeeldingAlt || item.titel,
      inhoud: portableBlocksToParagraphs(item.portableInhoud),
    };
  } catch {
    return mockNieuwsberichten.find((item) => item.slug === slug) ?? null;
  }
}

export async function getStandpunten(): Promise<Standpunt[]> {
  if (!client) return mockStandpunten;
  try {
    const data = await client.fetch<
      Array<
        Omit<Standpunt, "uitgebreideTekst"> & {
          uitgebreideTekstBlocks?: unknown[];
        }
      >
    >(STANDPUNTEN_QUERY, {}, { next: { revalidate: 60 } });
    if (!data || data.length === 0) return mockStandpunten;
    return data.map((item) => ({
      _id: item._id,
      thema: item.thema,
      slug: item.slug,
      korteSamenvatting: item.korteSamenvatting,
      uitgebreideTekst: portableBlocksToParagraphs(item.uitgebreideTekstBlocks),
      kernpunten: item.kernpunten || [],
      quote: item.quote,
      volgorde: item.volgorde,
    }));
  } catch {
    return mockStandpunten;
  }
}

export async function getLeden(): Promise<Lid[]> {
  if (!client) return mockLeden;
  try {
    const data = await client.fetch<
      Array<Omit<Lid, "biografie"> & { biografieBlocks?: unknown[] }>
    >(LEDEN_QUERY, {}, { next: { revalidate: 60 } });
    if (!data || data.length === 0) return mockLeden;
    return data.map((item) => ({
      ...item,
      portretfoto: item.portretfoto || "/images/lid-1.jpg",
      biografie: portableBlocksToParagraphs(item.biografieBlocks),
    }));
  } catch {
    return mockLeden;
  }
}

export async function getLidBySlug(slug: string): Promise<Lid | null> {
  if (!client) {
    return mockLeden.find((item) => item.slug === slug) ?? null;
  }
  try {
    const item = await client.fetch<
      (Omit<Lid, "biografie"> & { biografieBlocks?: unknown[] }) | null
    >(LID_BY_SLUG_QUERY, { slug }, { next: { revalidate: 60 } });
    if (!item) return mockLeden.find((l) => l.slug === slug) ?? null;
    return {
      ...item,
      portretfoto: item.portretfoto || "/images/lid-1.jpg",
      biografie: portableBlocksToParagraphs(item.biografieBlocks),
    };
  } catch {
    return mockLeden.find((item) => item.slug === slug) ?? null;
  }
}

export async function getFaqItems(): Promise<FaqItem[]> {
  if (!client) return mockFaqItems;
  try {
    const data = await client.fetch<FaqItem[]>(
      FAQ_QUERY,
      {},
      { next: { revalidate: 60 } }
    );
    if (!data || data.length === 0) return mockFaqItems;
    return data;
  } catch {
    return mockFaqItems;
  }
}

export async function getKernStandpunten(): Promise<WijkStandpunt[]> {
  if (!client) return mockWijkStandpunten;
  try {
    const data = await client.fetch<WijkStandpunt[]>(
      KERN_STANDPUNTEN_QUERY,
      {},
      { next: { revalidate: 60 } }
    );
    if (!data || data.length === 0) return mockWijkStandpunten;
    return data
      .map((item) => ({
        id: item.id,
        wijk: item.wijk,
        samenvatting: item.samenvatting,
        speerpunten: item.speerpunten || [],
      }))
      .sort((a, b) => a.wijk.localeCompare(b.wijk, "nl"));
  } catch {
    return mockWijkStandpunten;
  }
}
