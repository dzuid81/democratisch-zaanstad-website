import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, FileText, Newspaper, Search, Users } from "lucide-react";
import {
  getAlternateLanguages,
  isLocale,
  localizePath,
  type Locale,
} from "@/i18n/config";
import { getMessages, translateCategory } from "@/i18n/messages";
import { formatDate } from "@/lib/format";
import { searchSiteContent } from "@/sanity/lib/fetch";

export const dynamic = "force-dynamic";

interface ZoekenPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ q?: string }>;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "nl";
  const m = getMessages(locale);

  return {
    title: m.search.metaTitle,
    description: m.search.metaDescription,
    alternates: {
      canonical: localizePath("/zoeken", locale),
      ...getAlternateLanguages("/zoeken"),
    },
  };
}

export default async function ZoekenPage({
  params,
  searchParams,
}: ZoekenPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const m = getMessages(locale);
  const { q = "" } = await searchParams;
  const query = typeof q === "string" ? q.trim() : "";

  const searchResult = await searchSiteContent(query, undefined, locale);
  const {
    standpunten: matchedStandpunten,
    nieuws: matchedNieuws,
    leden: matchedLeden,
    totals,
  } = searchResult;

  const totalCount = totals.all;

  return (
    <div className="pt-[82px] sm:pt-[104px]">
      <section aria-labelledby="zoeken-kop" className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1
              id="zoeken-kop"
              className="text-3xl font-bold tracking-tight text-[#174734] sm:text-4xl"
            >
              {m.search.heading}
            </h1>
            <p className="mt-3 text-base text-[#55615C] sm:text-lg">
              {m.search.subheading}
            </p>
          </div>

          {/* Native HTML GET-formulier */}
          <form
            action={localizePath("/zoeken", locale)}
            method="GET"
            role="search"
            aria-label={m.search.dialogAria}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-[#174734]"
                aria-hidden="true"
              />
              <label htmlFor="zoeken-pagina-input" className="sr-only">
                {m.search.inputLabel}
              </label>
              <input
                id="zoeken-pagina-input"
                name="q"
                type="search"
                defaultValue={query}
                placeholder={m.search.placeholder}
                className="w-full rounded-xl border-2 border-[#174734]/20 bg-[#FAF8F5] py-3.5 pr-4 pl-12 text-base text-[#1A2420] placeholder:text-[#55615C]/70 focus:border-[#174734] focus:bg-white focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#174734] px-7 py-3.5 text-base font-bold text-white shadow-sm transition hover:bg-[#FE5000]"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span>{m.search.submit}</span>
            </button>
          </form>

          {/* Snelle zoeksuggesties */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm">
            <span className="font-medium text-[#55615C]">
              {m.search.suggestionsLabel}
            </span>
            {m.search.suggestions.map((term) => (
              <Link
                key={term}
                href={localizePath(`/zoeken?q=${encodeURIComponent(term)}`, locale)}
                className="rounded-full bg-[#F6F3EE] px-3.5 py-1 text-xs font-semibold text-[#174734] transition hover:bg-[#FE5000] hover:text-white"
              >
                {term}
              </Link>
            ))}
          </div>

          {/* Resultaten */}
          <div className="mt-12">
            {query ? (
              <p className="mb-6 text-sm font-semibold text-[#55615C]">
                {totalCount === 1
                  ? `${m.search.resultsSingle} "${query}"`
                  : `${totalCount} ${m.search.resultsPlural} "${query}"`}
              </p>
            ) : (
              <p className="mb-6 text-xs font-bold tracking-wider text-[#55615C] uppercase">
                {m.search.popularStandpuntenLabel}
              </p>
            )}

            {query && totalCount === 0 ? (
              <div className="rounded-2xl bg-[#F6F3EE] p-10 text-center">
                <p className="text-lg font-bold text-[#1A2420]">
                  {m.search.noResults} &ldquo;{query}&rdquo;
                </p>
                <p className="mt-2 text-sm text-[#55615C]">{m.search.tryAgain}</p>
              </div>
            ) : (
              <div className="space-y-10">
                {matchedStandpunten.length > 0 && (
                  <div>
                    <h2 className="mb-3 flex items-center gap-2 text-xs font-bold tracking-wider text-[#174734] uppercase">
                      <FileText className="h-4 w-4 text-[#FE5000]" aria-hidden="true" />
                      {m.search.positions} ({matchedStandpunten.length})
                    </h2>
                    <ul className="space-y-3">
                      {matchedStandpunten.map((s) => (
                        <li key={s._id}>
                          <Link
                            href={localizePath(`/standpunten?thema=${s.slug}`, locale)}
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
                      {m.search.news} ({matchedNieuws.length})
                    </h2>
                    <ul className="space-y-3">
                      {matchedNieuws.map((n) => (
                        <li key={n._id}>
                          <Link
                            href={localizePath(`/nieuws/${n.slug}`, locale)}
                            className="group flex items-center justify-between gap-4 rounded-2xl border border-black/5 bg-[#FAF8F5] px-5 py-4 transition hover:border-[#FE5000]/40 hover:bg-[#F6F3EE]"
                          >
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="rounded bg-[#174734]/10 px-2 py-0.5 text-[11px] font-semibold text-[#174734]">
                                  {translateCategory(n.categorie, locale)}
                                </span>
                                <span className="text-xs text-[#55615C]">
                                  {formatDate(n.datum, locale)}
                                </span>
                              </div>
                              <p className="mt-1 font-bold text-[#1A2420] group-hover:text-[#FE5000]">
                                {n.titel}
                              </p>
                              {n.samenvatting && (
                                <p className="mt-1 line-clamp-2 text-sm text-[#55615C]">
                                  {n.samenvatting}
                                </p>
                              )}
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
                      {m.search.people} ({matchedLeden.length})
                    </h2>
                    <ul className="space-y-3">
                      {matchedLeden.map((l) => (
                        <li key={l._id}>
                          <Link
                            href={localizePath(`/onze-mensen/${l.slug}`, locale)}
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
