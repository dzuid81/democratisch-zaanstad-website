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
  SITE_INSTELLINGEN_QUERY,
  STANDPUNTEN_QUERY,
} from "./queries";

interface PortableBlock {
  _type?: string;
  children?: { text?: string }[];
}

function portableBlocksToParagraphs(blocks: unknown): string[] {
  if (!Array.isArray(blocks)) return [];
  return (blocks as PortableBlock[])
    .filter((b) => b?._type === "block" && Array.isArray(b.children))
    .map((b) => (b.children || []).map((c) => c.text || "").join("").trim())
    .filter(Boolean);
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
    const data = await client.fetch<
      Array<Nieuwsbericht & { portableInhoud?: unknown[] }>
    >(NIEUWS_QUERY, {}, { next: { revalidate: 60 } });
    if (!data || data.length === 0) return mockNieuwsberichten;
    return data.map((item) => ({
      ...item,
      afbeelding: item.afbeelding || "/images/zaandam-centrum.jpg",
      afbeeldingAlt: item.afbeeldingAlt || item.titel,
      inhoud: portableBlocksToParagraphs(item.portableInhoud),
    }));
  } catch {
    return mockNieuwsberichten;
  }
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
