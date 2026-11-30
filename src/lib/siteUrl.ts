/**
 * Geeft de ingestelde publieke site-URL (zonder afsluitende slash) terug zodra
 * NEXT_PUBLIC_SITE_URL in de omgeving is geconfigureerd.
 * Zolang de definitieve domeinnaam nog niet is ingesteld retourneert deze functie null.
 */
export function getConfiguredSiteUrl(): string | null {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return null;

  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return null;
    }
    return parsed.origin;
  } catch {
    return null;
  }
}

export function getMetadataBase(): URL | undefined {
  const url = getConfiguredSiteUrl();
  return url ? new URL(url) : undefined;
}
