import { cache } from "react";
import {
  mockFaqItems,
  mockLeden,
  mockNieuwsberichten,
  mockSiteInstellingen,
  mockStandpunten,
  mockWijkStandpunten,
} from "@/data/mockData";
import type { Locale } from "@/i18n/config";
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
  getFaqQuery,
  getKernStandpuntenQuery,
  getLedenQuery,
  getLidBySlugQuery,
  getNieuwsBySlugQuery,
  getNieuwsQuery,
  getNieuwsSearchIndexQuery,
  getRecentNieuwsQuery,
  getSiteInstellingenQuery,
  getStandpuntenQuery,
} from "./queries";

interface PortableBlock {
  _type?: string;
  children?: Array<{ text?: string }>;
}

export interface SearchStandpuntHit {
  _id: string;
  thema: string;
  slug: string;
  korteSamenvatting: string;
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
    .filter((b) => b && b._type === "block" && Array.isArray(b.children))
    .map((b) => b.children!.map((c) => c.text ?? "").join(""))
    .map((s) => s.trim())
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

const DEFAULT_EN_BANNERS = {
  slogan: "Simply Common Sense",
  linkerBanner: {
    titel: "Simply Common Sense",
    tekst:
      "No political games, just down-to-earth local choices for all seven villages and Zaandam. We listen to residents and local businesses first.",
    linkTekst: "View our Positions",
    linkUrl: "/standpunten",
  },
  rechterBanner: {
    titel: "Together for Zaanstad",
    tekst:
      "Thank you for your trust! Together with a committed Council Group and Party Board, we work every day for a safe, affordable and liveable Zaanstad.",
    linkTekst: "Meet our team",
    linkUrl: "/onze-mensen",
  },
};

export const getSiteInstellingen = cache(async (
  locale: Locale = "nl"
): Promise<SiteInstellingen> => {
  const defaultSettings: SiteInstellingen =
    locale === "en"
      ? {
          ...mockSiteInstellingen,
          slogan: DEFAULT_EN_BANNERS.slogan,
          linkerBanner: DEFAULT_EN_BANNERS.linkerBanner,
          rechterBanner: DEFAULT_EN_BANNERS.rechterBanner,
        }
      : mockSiteInstellingen;

  if (!client) return defaultSettings;
  try {
    const data = await client.fetch<Partial<SiteInstellingen> | null>(
      getSiteInstellingenQuery(locale),
      {},
      { next: { revalidate: 60 } }
    );
    if (!data) return defaultSettings;

    // Gebruik voor EN standaard de nette Engelse homepage-banners zolang siteInstellingen in Sanity nog niet is vertaald
    const useEnBannerDefaults = locale === "en" && data.isFallbackToDutch;

    return {
      ...defaultSettings,
      ...data,
      socials: {
        ...defaultSettings.socials,
        ...(data.socials || {}),
      },
      linkerBanner: useEnBannerDefaults
        ? {
            ...DEFAULT_EN_BANNERS.linkerBanner,
            linkUrl: data.linkerBanner?.linkUrl || DEFAULT_EN_BANNERS.linkerBanner.linkUrl,
          }
        : {
            ...defaultSettings.linkerBanner,
            ...(data.linkerBanner || {}),
          },
      rechterBanner: useEnBannerDefaults
        ? {
            ...DEFAULT_EN_BANNERS.rechterBanner,
            linkUrl: data.rechterBanner?.linkUrl || DEFAULT_EN_BANNERS.rechterBanner.linkUrl,
          }
        : {
            ...defaultSettings.rechterBanner,
            ...(data.rechterBanner || {}),
          },
      isFallbackToDutch: useEnBannerDefaults ? false : Boolean(data.isFallbackToDutch),
    };
  } catch {
    return defaultSettings;
  }
});

function optimizeSanityImageUrl(
  url: string | undefined | null,
  width: number,
  quality: number = 80
): string | undefined {
  if (!url) return undefined;
  if (!url.includes("cdn.sanity.io/images/")) return url;
  const separator = url.includes("?") ? "&" : "?";
  return `${url}${separator}w=${width}&auto=format&q=${quality}&fit=max`;
}

export const getRecentNieuwsberichten = cache(async (
  locale: Locale = "nl",
  limit: number = 8
): Promise<Nieuwsbericht[]> => {
  const fallback = mockNieuwsberichten.slice(0, limit).map((n) => ({
    ...n,
    isFallbackToDutch: locale === "en",
  }));
  if (!client) return fallback;
  try {
    const data = await client.fetch<Array<Omit<Nieuwsbericht, "inhoud">>>(
      getRecentNieuwsQuery(locale, limit),
      {},
      { next: { revalidate: 60 } }
    );
    if (!data || data.length === 0) return fallback;
    return data.map((item) => ({
      ...item,
      afbeelding:
        optimizeSanityImageUrl(item.afbeelding, 800, 80) ||
        "/images/zaandam-centrum.jpg",
      afbeeldingAlt: item.afbeeldingAlt || item.titel,
      inhoud: [],
    }));
  } catch {
    return fallback;
  }
});

export async function getNieuwsberichten(
  locale: Locale = "nl"
): Promise<Nieuwsbericht[]> {
  if (!client) {
    return mockNieuwsberichten.map((n) => ({
      ...n,
      isFallbackToDutch: locale === "en",
    }));
  }
  try {
    const data = await client.fetch<Array<Omit<Nieuwsbericht, "inhoud">>>(
      getNieuwsQuery(locale),
      {},
      { next: { revalidate: 60 } }
    );
    if (!data || data.length === 0) {
      return mockNieuwsberichten.map((n) => ({
        ...n,
        isFallbackToDutch: locale === "en",
      }));
    }
    return data.map((item) => ({
      ...item,
      afbeelding:
        optimizeSanityImageUrl(item.afbeelding, 800, 80) ||
        "/images/zaandam-centrum.jpg",
      afbeeldingAlt: item.afbeeldingAlt || item.titel,
      inhoud: [],
    }));
  } catch {
    return mockNieuwsberichten.map((n) => ({
      ...n,
      isFallbackToDutch: locale === "en",
    }));
  }
}

async function getNieuwsZoekIndex(
  locale: Locale = "nl"
): Promise<NieuwsSearchIndexDoc[]> {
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
      getNieuwsSearchIndexQuery(locale),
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
  limits?: { standpunten?: number; nieuws?: number; leden?: number },
  locale: Locale = "nl"
): Promise<SiteSearchResult> {
  const query = rawQuery.trim();
  const tokens = tokenizeQuery(query);
  const fullNorm = normalizeSearchText(query);

  const [standpunten, nieuwsIndex, leden] = await Promise.all([
    getStandpunten(locale),
    getNieuwsZoekIndex(locale),
    getLeden(locale),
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
  slug: string,
  locale: Locale = "nl"
): Promise<Nieuwsbericht | null> {
  const findMock = () => {
    const found = mockNieuwsberichten.find((item) => item.slug === slug);
    return found ? { ...found, isFallbackToDutch: locale === "en" } : null;
  };

  if (!client) return findMock();
  try {
    const item = await client.fetch<
      (Nieuwsbericht & { portableInhoud?: unknown[] }) | null
    >(getNieuwsBySlugQuery(locale), { slug }, { next: { revalidate: 60 } });
    if (!item) return findMock();
    return {
      ...item,
      afbeelding:
        optimizeSanityImageUrl(item.afbeelding, 1400, 82) ||
        "/images/zaandam-centrum.jpg",
      afbeeldingAlt: item.afbeeldingAlt || item.titel,
      inhoud: portableBlocksToParagraphs(item.portableInhoud),
    };
  } catch {
    return findMock();
  }
}

export const getStandpunten = cache(async (
  locale: Locale = "nl"
): Promise<Standpunt[]> => {
  const fallback = mockStandpunten.map((s) => ({
    ...s,
    isFallbackToDutch: locale === "en",
  }));
  if (!client) return fallback;
  try {
    const data = await client.fetch<
      Array<
        Omit<Standpunt, "uitgebreideTekst"> & {
          uitgebreideTekstBlocks?: unknown[];
        }
      >
    >(getStandpuntenQuery(locale), {}, { next: { revalidate: 60 } });
    if (!data || data.length === 0) return fallback;
    return data.map((item) => ({
      _id: item._id,
      thema: item.thema,
      slug: item.slug,
      korteSamenvatting: item.korteSamenvatting,
      uitgebreideTekst: portableBlocksToParagraphs(item.uitgebreideTekstBlocks),
      kernpunten: item.kernpunten || [],
      quote: item.quote,
      volgorde: item.volgorde,
      isFallbackToDutch: item.isFallbackToDutch,
    }));
  } catch {
    return fallback;
  }
});

export const getLeden = cache(async (locale: Locale = "nl"): Promise<Lid[]> => {
  const fallback = mockLeden.map((l) => ({
    ...l,
    isFallbackToDutch: locale === "en",
  }));
  if (!client) return fallback;
  try {
    const data = await client.fetch<
      Array<Omit<Lid, "biografie"> & { biografieBlocks?: unknown[] }>
    >(getLedenQuery(locale), {}, { next: { revalidate: 60 } });
    if (!data || data.length === 0) return fallback;
    return data.map((item) => ({
      ...item,
      portretfoto:
        optimizeSanityImageUrl(item.portretfoto, 600, 82) || "/images/lid-1.jpg",
      biografie: portableBlocksToParagraphs(item.biografieBlocks),
    }));
  } catch {
    return fallback;
  }
});

export async function getLidBySlug(
  slug: string,
  locale: Locale = "nl"
): Promise<Lid | null> {
  const findMock = () => {
    const found = mockLeden.find((item) => item.slug === slug);
    return found ? { ...found, isFallbackToDutch: locale === "en" } : null;
  };
  if (!client) return findMock();
  try {
    const item = await client.fetch<
      (Omit<Lid, "biografie"> & { biografieBlocks?: unknown[] }) | null
    >(getLidBySlugQuery(locale), { slug }, { next: { revalidate: 60 } });
    if (!item) return findMock();
    return {
      ...item,
      portretfoto:
        optimizeSanityImageUrl(item.portretfoto, 800, 82) || "/images/lid-1.jpg",
      biografie: portableBlocksToParagraphs(item.biografieBlocks),
    };
  } catch {
    return findMock();
  }
}

export async function getFaqItems(locale: Locale = "nl"): Promise<FaqItem[]> {
  const fallback = mockFaqItems.map((f) => ({
    ...f,
    isFallbackToDutch: locale === "en",
  }));
  if (!client) return fallback;
  try {
    const data = await client.fetch<FaqItem[]>(
      getFaqQuery(locale),
      {},
      { next: { revalidate: 60 } }
    );
    if (!data || data.length === 0) return fallback;
    return data;
  } catch {
    return fallback;
  }
}

export async function getKernStandpunten(
  locale: Locale = "nl"
): Promise<WijkStandpunt[]> {
  const fallback = mockWijkStandpunten.map((w) => ({
    ...w,
    isFallbackToDutch: locale === "en",
  }));
  if (!client) return fallback;
  try {
    const data = await client.fetch<WijkStandpunt[]>(
      getKernStandpuntenQuery(locale),
      {},
      { next: { revalidate: 60 } }
    );
    if (!data || data.length === 0) return fallback;
    return data
      .map((item) => ({
        id: item.id,
        wijk: item.wijk,
        samenvatting: item.samenvatting,
        speerpunten: item.speerpunten || [],
        isFallbackToDutch: item.isFallbackToDutch,
      }))
      .sort((a, b) => a.wijk.localeCompare(b.wijk, "nl"));
  } catch {
    return fallback;
  }
}
