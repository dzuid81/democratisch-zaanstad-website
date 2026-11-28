import type { MetadataRoute } from "next";
import { getConfiguredSiteUrl } from "@/lib/siteUrl";

export default function robots(): MetadataRoute.Robots {
  if (process.env.DISALLOW_INDEXING === "true") {
    return {
      rules: [
        {
          userAgent: "*",
          disallow: "/",
        },
      ],
    };
  }

  const siteUrl = getConfiguredSiteUrl();

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/studio", "/studio/", "/api/"],
      },
    ],
    ...(siteUrl ? { sitemap: `${siteUrl}/sitemap.xml` } : {}),
  };
}
