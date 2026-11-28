import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText, Newspaper, Search, Users } from "lucide-react";
import { formatDutchDate } from "@/lib/format";
import {
  getLeden,
  getNieuwsberichten,
  getStandpunten,
} from "@/sanity/lib/fetch";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Zoeken",
  description:
    "Zoek in alle standpunten, nieuwsberichten en teamleden van Democratisch Zaanstad.",
};

interface ZoekenPageProps {
  searchParams: Promise<{ q?: string }>;
}

const SUGGESTIES = ["wonen", "verkeer", "groen", "Krommenie", "veiligheid", "bestuur"];

export default async function ZoekenPage({ searchParams }: ZoekenPageProps) {
  const { q = "" } = await searchParams;
  const query = typeof q === "string" ? q.trim() : "";
  const trimmed = query.toLowerCase();

  const [standpunten, nieuws, leden] = await Promise.all([
    getStandpunten(),
    getNieuwsberichten(),
    getLeden(),
  ]);

  const matchedStandpunten = trimmed
    ? standpunten.filter(
        (s) =>
          s.thema.toLowerCase().includes(trimmed) ||
          s.korteSamenvatting.toLowerCase().includes(trimmed) ||
          s.uitgebreideTekst.some((p) => p.toLowerCase().includes(trimmed)) ||
          s.kernpunten.some((k) => k.toLowerCase().includes(trimmed))
      )
    : standpunten.slice(0, 4);

  const matchedNieuws = trimmed
    ? nieuws.filter(
        (n) =>
          n.titel.toLowerCase().includes(trimmed) ||
          n.categorie.toLowerCase().includes(trimmed) ||
          n.samenvatting.toLowerCase().includes(trimmed) ||
          n.inhoud.some((p) => p.toLowerCase().includes(trimmed))
      )
    : nieuws.slice(0, 4);

  const matchedLeden = trimmed
    ? leden.filter(
        (l) =>
          l.naam.toLowerCase().includes(trimmed) ||
          l.portefeuille.toLowerCase().includes(trimmed) ||
          l.functielabels.some((f) => f.toLowerCase().includes(trimmed))
      )
    : [];

  const totalCount =
    matchedStandpunten.length + matchedNieuws.length + matchedLeden.length;

  return (
    <div className="pt-[82px] sm:pt-[104px]">
      <section aria-labelledby="zoeken-kop" className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1
              id="zoeken-kop"
              className="text-4xl font-extrabold tracking-tight text-[#174734] sm:text-5xl"
            >
              Zoeken op de website
            </h1>
            <p className="mt-3 text-base text-[#55615C] sm:text-lg">
              Zoek direct in al onze standpunten, nieuwsberichten en teamleden.
            </p>
          </div>

          {/* Native HTML GET-formulier: werkt altijd, zowel mét als zonder JavaScript */}
          <form
            action="/zoeken"
            method="GET"
            role="search"
            aria-label="Zoek op Democratisch Zaanstad"
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-[#174734]"
                aria-hidden="true"
              />
              <label htmlFor="zoeken-pagina-input" className="sr-only">
                Zoekterm
              </label>
              <input
                id="zoeken-pagina-input"
                name="q"
                type="search"
                defaultValue={query}
                placeholder="Zoek op onderwerp, wijk, nieuws, persoon of standpunt..."
                className="w-full rounded-xl border-2 border-[#174734]/20 bg-[#FAF8F5] py-3.5 pr-4 pl-12 text-base text-[#1A2420] placeholder:text-[#55615C]/70 focus:border-[#174734] focus:bg-white focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#174734] px-7 py-3.5 text-base font-bold text-white shadow-sm transition hover:bg-[#FE5000]"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span>Zoeken</span>
            </button>
          </form>

          {/* Snelle zoeksuggesties */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm">
            <span className="font-medium text-[#55615C]">Suggesties:</span>
            {SUGGESTIES.map((term) => (
              <Link
                key={term}
                href={`/zoeken?q=${encodeURIComponent(term)}`}
                className="rounded-full bg-[#F6F3EE] px-3.5 py-1 text-xs font-semibold text-[#174734] transition hover:bg-[#FE5000] hover:text-white"
              >
                {term}
              </Link>
            ))}
          </div>

          {/* Resultaten */}
          <div className="mt-12">
            {trimmed ? (
              <p className="mb-6 text-sm font-semibold text-[#55615C]">
                {totalCount === 1
                  ? `1 resultaat gevonden voor "${query}"`
                  : `${totalCount} resultaten gevonden voor "${query}"`}
              </p>
            ) : (
              <p className="mb-6 text-xs font-bold tracking-wider text-[#55615C] uppercase">
                Populaire standpunten en recent nieuws
              </p>
            )}

            {trimmed && totalCount === 0 ? (
              <div className="rounded-2xl bg-[#F6F3EE] p-10 text-center">
                <p className="text-lg font-bold text-[#1A2420]">
                  Geen resultaten gevonden voor &ldquo;{query}&rdquo;
                </p>
                <p className="mt-2 text-sm text-[#55615C]">
                  Probeer een ander trefwoord, zoals <em>wonen</em>, <em>verkeer</em>,{" "}
                  <em>groen</em> of een wijknaam zoals <em>Krommenie</em>.
                </p>
              </div>
            ) : (
              <div className="space-y-10">
                {matchedStandpunten.length > 0 && (
                  <div>
                    <h2 className="mb-3 flex items-center gap-2 text-xs font-bold tracking-wider text-[#174734] uppercase">
                      <FileText className="h-4 w-4 text-[#FE5000]" aria-hidden="true" />
                      Standpunten ({matchedStandpunten.length})
                    </h2>
                    <ul className="space-y-3">
                      {matchedStandpunten.map((s) => (
                        <li key={s._id}>
                          <Link
                            href={`/standpunten?thema=${s.slug}`}
                            className="group flex items-center justify-between gap-4 rounded-2xl border border-black/5 bg-[#FAF8F5] px-5 py-4 transition hover:border-[#FE5000]/40 hover:bg-[#F6F3EE]"
                          >
                            <div>
                              <p className="font-bold text-[#174734] group-hover:text-[#FE5000]">
                                {s.thema}
                              </p>
                              <p className="mt-0.5 text-sm text-[#55615C]">
                                {s.korteSamenvatting}
                              </p>
                            </div>
                            <ArrowRight
                              className="h-4 w-4 shrink-0 text-[#55615C] transition-transform group-hover:translate-x-1 group-hover:text-[#FE5000]"
                              aria-hidden="true"
                            />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {matchedNieuws.length > 0 && (
                  <div>
                    <h2 className="mb-3 flex items-center gap-2 text-xs font-bold tracking-wider text-[#174734] uppercase">
                      <Newspaper className="h-4 w-4 text-[#FE5000]" aria-hidden="true" />
                      Nieuwsberichten ({matchedNieuws.length})
                    </h2>
                    <ul className="space-y-3">
                      {matchedNieuws.map((n) => (
                        <li key={n._id}>
                          <Link
                            href={`/nieuws/${n.slug}`}
                            className="group flex items-center justify-between gap-4 rounded-2xl border border-black/5 bg-[#FAF8F5] px-5 py-4 transition hover:border-[#FE5000]/40 hover:bg-[#F6F3EE]"
                          >
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="rounded bg-[#174734]/10 px-2 py-0.5 text-[11px] font-semibold text-[#174734]">
                                  {n.categorie}
                                </span>
                                <span className="text-xs text-[#55615C]">
                                  {formatDutchDate(n.datum)}
                                </span>
                              </div>
                              <p className="mt-1 font-bold text-[#1A2420] group-hover:text-[#FE5000]">
                                {n.titel}
                              </p>
                            </div>
                            <ArrowRight
                              className="h-4 w-4 shrink-0 text-[#55615C] transition-transform group-hover:translate-x-1 group-hover:text-[#FE5000]"
                              aria-hidden="true"
                            />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {matchedLeden.length > 0 && (
                  <div>
                    <h2 className="mb-3 flex items-center gap-2 text-xs font-bold tracking-wider text-[#174734] uppercase">
                      <Users className="h-4 w-4 text-[#FE5000]" aria-hidden="true" />
                      Onze mensen ({matchedLeden.length})
                    </h2>
                    <ul className="space-y-3">
                      {matchedLeden.map((l) => (
                        <li key={l._id}>
                          <Link
                            href={`/onze-mensen/${l.slug}`}
                            className="group flex items-center justify-between gap-4 rounded-2xl border border-black/5 bg-[#FAF8F5] px-5 py-4 transition hover:border-[#FE5000]/40 hover:bg-[#F6F3EE]"
                          >
                            <div>
                              <p className="font-bold text-[#1A2420] group-hover:text-[#FE5000]">
                                {l.naam}
                              </p>
                              <p className="text-sm text-[#55615C]">{l.portefeuille}</p>
                            </div>
                            <ArrowRight
                              className="h-4 w-4 shrink-0 text-[#55615C] transition-transform group-hover:translate-x-1 group-hover:text-[#FE5000]"
                              aria-hidden="true"
                            />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
