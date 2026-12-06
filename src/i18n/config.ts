export const LOCALES = ["nl", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "nl";

export function isLocale(value: string): value is Locale {
  return value === "nl" || value === "en";
}

/**
 * Verwijdert een eventuele /nl of /en prefix van een pad en geeft altijd een schoon pad terug beginnend met '/'.
 */
export function stripLocalePrefix(pathname: string): string {
  if (!pathname || pathname === "/nl" || pathname === "/en") {
    return "/";
  }
  if (pathname.startsWith("/nl/")) {
    return pathname.slice(3) || "/";
  }
  if (pathname.startsWith("/en/")) {
    return pathname.slice(3) || "/";
  }
  return pathname.startsWith("/") ? pathname : `/${pathname}`;
}

/**
 * Bouwt de canonieke URL voor de gewenste taal:
 * - Nederlands (default): altijd zonder prefix ('/', '/nieuws', '/standpunten')
 * - Engels: altijd met '/en'-prefix ('/en', '/en/nieuws', '/en/standpunten')
 * Externe URL's, ankers (#...), /studio, /api en /downloads blijven ongewijzigd.
 */
export function localizePath(path: string, locale: Locale): string {
  if (
    !path ||
    path.startsWith("#") ||
    path.startsWith("mailto:") ||
    path.startsWith("tel:") ||
    /^https?:\/\//i.test(path)
  ) {
    return path;
  }

  // Splits eventuele query/hash zodat we alleen het pad aanpassen
  const match = path.match(/^([^?#]*)(.*)$/);
  const rawPathname = match ? match[1] : path;
  const suffix = match ? match[2] : "";

  const cleanPath = stripLocalePrefix(rawPathname);

  if (
    cleanPath === "/studio" ||
    cleanPath.startsWith("/studio/") ||
    cleanPath.startsWith("/api/") ||
    cleanPath.startsWith("/downloads/") ||
    cleanPath.startsWith("/images/")
  ) {
    return `${cleanPath}${suffix}`;
  }

  if (locale === "en") {
    return cleanPath === "/" ? `/en${suffix}` : `/en${cleanPath}${suffix}`;
  }
  return `${cleanPath}${suffix}`;
}

/**
 * Genereert SEO-vriendelijke hreflang alternates (nl, en, x-default) voor Next.js Metadata.
 */
export function getAlternateLanguages(path: string): {
  canonical?: string;
  languages: Record<string, string>;
} {
  const nlPath = localizePath(path, "nl");
  const enPath = localizePath(path, "en");
  return {
    languages: {
      nl: nlPath,
      en: enPath,
      "x-default": nlPath,
    },
  };
}
