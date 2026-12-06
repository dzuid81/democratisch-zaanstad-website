import { notFound } from "next/navigation";

/**
 * Vangt onbekende paden binnen /[locale]/... op en activeert de tweetalige
 * Democratisch Zaanstad 404-pagina in [locale]/not-found.tsx met Header en Footer.
 */
export default function CatchAllNotFoundPage() {
  notFound();
}
