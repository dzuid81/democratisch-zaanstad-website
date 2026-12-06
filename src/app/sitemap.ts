import type { MetadataRoute } from "next";
import { getConfiguredSiteUrl } from "@/lib/siteUrl";
import { getLeden, getNieuwsberichten } from "@/sanity/lib/fetch";
import { localizePath } from "@/i18n/config";

const JURIDISCHE_SLUGS = [
  "statuten",
  "hhr",
  "disclaimer",
  "privacy-policy",
  "cookiebeleid",
];

export const revalidate = 3600;

function makeBilingualEntries(
  siteUrl: string,
  path: string,
  options: {
    lastModified: Date;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }
): MetadataRoute.Sitemap {
  const nlUrl = `${siteUrl}${localizePath(path, "nl")}`;
  const enUrl = `${siteUrl}${localizePath(path, "en")}`;
  const alternates = {
    languages: {
      nl: nlUrl,
      en: enUrl,
    },
  };

  return [
    {
      url: nlUrl,
      lastModified: options.lastModified,
      changeFrequency: options.changeFrequency,
      priority: options.priority,
      alternates,
    },
    {
      url: enUrl,
      lastModified: options.lastModified,
      changeFrequency: options.changeFrequency,
      priority: Math.max(0.1, Number((options.priority - 0.05).toFixed(2))),
      alternates,
    },
  ];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getConfiguredSiteUrl();
  // Zolang de definitieve domeinnaam nog niet via NEXT_PUBLIC_SITE_URL is ingesteld,
  // vullen we geen fictief domein in.
  if (!siteUrl) {
    return [];
  }

  const [nieuws, leden] = await Promise.all([
    getNieuwsberichten("nl"),
    getLeden("nl"),
  ]);

  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    ...makeBilingualEntries(siteUrl, "/", {
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    }),
    ...makeBilingualEntries(siteUrl, "/standpunten", {
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    }),
    ...makeBilingualEntries(siteUrl, "/nieuws", {
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    }),
    ...makeBilingualEntries(siteUrl, "/onze-mensen", {
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    }),
    ...makeBilingualEntries(siteUrl, "/contact", {
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    }),
    ...makeBilingualEntries(siteUrl, "/word-lid", {
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    }),
  ];

  const nieuwsRoutes: MetadataRoute.Sitemap = nieuws.flatMap((item) =>
    makeBilingualEntries(siteUrl, `/nieuws/${item.slug}`, {
      lastModified: item.datum ? new Date(item.datum) : now,
      changeFrequency: "monthly",
      priority: 0.75,
    })
  );

  const ledenRoutes: MetadataRoute.Sitemap = leden.flatMap((lid) =>
    makeBilingualEntries(siteUrl, `/onze-mensen/${lid.slug}`, {
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.65,
    })
  );

  const juridischRoutes: MetadataRoute.Sitemap = JURIDISCHE_SLUGS.flatMap(
    (slug) =>
      makeBilingualEntries(siteUrl, `/juridisch/${slug}`, {
        lastModified: now,
        changeFrequency: "yearly",
        priority: 0.3,
      })
  );

  return [
    ...staticRoutes,
    ...nieuwsRoutes,
    ...ledenRoutes,
    ...juridischRoutes,
  ];
}
