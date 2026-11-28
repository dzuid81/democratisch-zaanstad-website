import type { MetadataRoute } from "next";
import { getConfiguredSiteUrl } from "@/lib/siteUrl";
import { getLeden, getNieuwsberichten } from "@/sanity/lib/fetch";

const JURIDISCHE_SLUGS = [
  "statuten",
  "hhr",
  "disclaimer",
  "privacy-policy",
  "verkiezingsprogramma",
];

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getConfiguredSiteUrl();
  // Zolang de definitieve domeinnaam nog niet via NEXT_PUBLIC_SITE_URL is ingesteld,
  // vullen we geen fictief domein in.
  if (!siteUrl) {
    return [];
  }

  const [nieuws, leden] = await Promise.all([
    getNieuwsberichten(),
    getLeden(),
  ]);

  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${siteUrl}/`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${siteUrl}/standpunten`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/nieuws`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/onze-mensen`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/word-lid`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
  ];

  const nieuwsRoutes: MetadataRoute.Sitemap = nieuws.map((item) => ({
    url: `${siteUrl}/nieuws/${item.slug}`,
    lastModified: item.datum ? new Date(item.datum) : now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const ledenRoutes: MetadataRoute.Sitemap = leden.map((lid) => ({
    url: `${siteUrl}/onze-mensen/${lid.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.65,
  }));

  const juridischRoutes: MetadataRoute.Sitemap = JURIDISCHE_SLUGS.map(
    (slug) => ({
      url: `${siteUrl}/juridisch/${slug}`,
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
