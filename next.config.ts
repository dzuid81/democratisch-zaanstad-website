import type { NextConfig } from "next";

const isStandalone =
  process.env.NEXT_OUTPUT_STANDALONE === "true" ||
  Boolean(process.env.FIREBASE_APP_HOSTING);
const enableCdnCache = process.env.ENABLE_CDN_CACHE === "true";
const disallowIndexing = process.env.DISALLOW_INDEXING === "true";

const nextConfig: NextConfig = {
  ...(isStandalone ? { output: "standalone" as const } : {}),
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    const securityHeaders = [
      {
        key: "X-Content-Type-Options",
        value: "nosniff",
      },
      {
        key: "Referrer-Policy",
        value: "strict-origin-when-cross-origin",
      },
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
      },
      {
        key: "Strict-Transport-Security",
        value: "max-age=31536000; includeSubDomains",
      },
      ...(process.env.ENABLE_FRAME_GUARD === "true"
        ? [
            {
              key: "X-Frame-Options",
              value: "SAMEORIGIN",
            },
          ]
        : []),
      ...(disallowIndexing
        ? [
            {
              key: "X-Robots-Tag",
              value: "noindex, nofollow",
            },
          ]
        : []),
    ];

    const noStoreHeader = [
      {
        key: "Cache-Control",
        value: "no-cache, no-store, must-revalidate",
      },
    ];

    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      ...(enableCdnCache
        ? [
            {
              source: "/api/(.*)",
              headers: noStoreHeader,
            },
            {
              source: "/studio(.*)",
              headers: noStoreHeader,
            },
          ]
        : [
            {
              source: "/((?!_next/static|images|downloads|favicon.ico).*)",
              headers: noStoreHeader,
            },
          ]),
    ];
  },
};

export default nextConfig;
