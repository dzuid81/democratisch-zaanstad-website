import { NextRequest, NextResponse } from "next/server";

const EXCLUDED_PREFIXES = [
  "/studio",
  "/api",
  "/downloads",
  "/images",
  "/_next",
];

const EXCLUDED_EXACT = new Set([
  "/robots.txt",
  "/sitemap.xml",
  "/favicon.ico",
  "/icon.png",
  "/apple-icon.png",
  "/manifest.webmanifest",
]);

function isExcludedPath(pathname: string): boolean {
  if (EXCLUDED_EXACT.has(pathname)) return true;
  if (EXCLUDED_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))) {
    return true;
  }
  // Statische bestanden met extensie (zoals .webp, .png, .pdf, .svg, .ico, .xml, .txt) nooit herschrijven
  if (/\.[a-z0-9]{2,6}$/i.test(pathname)) return true;
  return false;
}

/**
 * Next.js 16 proxy voor tweetalige routing zonder browsertaal-redirect:
 * - Externe verzoeken op /nl en /nl/... worden al vóór deze proxy 308 doorgestuurd door next.config.ts redirects()
 * - Nederlands blijft altijd de standaardtaal op root-URL's (/...) via interne rewrite naar /nl/...
 * - /en en /en/... draaien direct op de Engelse locale
 * - /studio, /api, /downloads, /images en systeembestanden blijven 100% onaangeraakt
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const isInternalRewrite = request.headers.get("x-dz-locale-rewrite") === "1";

  if (isExcludedPath(pathname) || isInternalRewrite) {
    return NextResponse.next();
  }

  // Canonieke redirect voor externe bezoeken aan /nl of /nl/... -> / of /...
  if (pathname === "/nl" || pathname.startsWith("/nl/")) {
    const targetPath = pathname === "/nl" ? "/" : pathname.slice(3);
    const redirectUrl = new URL(`${targetPath}${search}`, request.url);
    return NextResponse.redirect(redirectUrl, 308);
  }

  // Engelse versie blijft direct op /en/...
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    return NextResponse.next();
  }

  // Alle overige paden draaien standaard in het Nederlands (interne rewrite naar /nl/...)
  const rewriteUrl = request.nextUrl.clone();
  rewriteUrl.pathname = pathname === "/" ? "/nl" : `/nl${pathname}`;
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-dz-locale-rewrite", "1");
  return NextResponse.rewrite(rewriteUrl, {
    request: { headers: requestHeaders },
  });
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|api|studio|downloads|images|favicon\\.ico|icon\\.png|apple-icon\\.png|robots\\.txt|sitemap\\.xml).*)",
  ],
};
