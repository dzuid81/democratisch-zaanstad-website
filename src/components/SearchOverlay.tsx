"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, FileText, Loader2, Newspaper, Search, Users, X } from "lucide-react";
import type { Lid, Nieuwsbericht, Standpunt } from "@/types/content";
import type { SiteSearchResult } from "@/sanity/lib/fetch";
import { formatDate } from "@/lib/format";
import { localizePath } from "@/i18n/config";
import { useLocale, useMessages } from "@/i18n/LocaleContext";
import { translateCategory } from "@/i18n/messages";

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
  nieuws: Nieuwsbericht[];
  standpunten: Standpunt[];
  leden: Lid[];
}

/**
 * Uitklapbare zoekbalk direct onder de vaste menubalk.
 * Toont bij een leeg veld direct suggesties en doorzoekt bij invoer realtime
 * via /api/zoeken alle 369+ nieuwsberichten (inclusief volledige tekst), standpunten en teamleden.
 */
export function SearchOverlay({
  open,
  onClose,
  nieuws,
  standpunten,
}: SearchOverlayProps) {
  const locale = useLocale();
  const m = useMessages();
  const [query, setQuery] = useState("");
  const [remoteResult, setRemoteResult] = useState<SiteSearchResult | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;

    const rafId = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  const trimmed = query.trim();

  useEffect(() => {
    if (!open || !trimmed) return;

    const controller = new AbortController();

    const timer = window.setTimeout(async () => {
      try {
        const res = await fetch(
          `/api/zoeken?q=${encodeURIComponent(trimmed)}&locale=${locale}`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error("Zoekverzoek mislukt");
        const data = (await res.json()) as SiteSearchResult;
        if (!controller.signal.aborted) {
          setRemoteResult(data);
        }
      } catch (err) {
        if ((err as Error).name !== "AbortError" && !controller.signal.aborted) {
          setRemoteResult({
            query: trimmed,
            standpunten: [],
            nieuws: [],
            leden: [],
            totals: { standpunten: 0, nieuws: 0, leden: 0, all: 0 },
          });
        }
      }
    }, 180);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [open, trimmed, locale]);

  if (!open) return null;

  const isSearching = Boolean(trimmed);
  const currentRemote =
    isSearching && remoteResult && remoteResult.query === trimmed
      ? remoteResult
      : null;
  const loading = isSearching && !currentRemote;
  const activeResults: SiteSearchResult = isSearching
    ? currentRemote ?? {
        query: trimmed,
        standpunten: [],
        nieuws: [],
        leden: [],
        totals: { standpunten: 0, nieuws: 0, leden: 0, all: 0 },
      }
    : {
        query: "",
        standpunten: standpunten.slice(0, 4).map((s) => ({
          _id: s._id,
          thema: s.thema,
          slug: s.slug,
          korteSamenvatting: s.korteSamenvatting,
        })),
        nieuws: nieuws.slice(0, 3).map((n) => ({
          _id: n._id,
          titel: n.titel,
          slug: n.slug,
          datum: n.datum,
          categorie: n.categorie,
          samenvatting: n.samenvatting,
          auteur: n.auteur,
        })),
        leden: [],
        totals: {
          standpunten: Math.min(4, standpunten.length),
          nieuws: Math.min(3, nieuws.length),
          leden: 0,
          all: Math.min(4, standpunten.length) + Math.min(3, nieuws.length),
        },
      };

  const hasMoreResults =
    isSearching &&
    (activeResults.totals.nieuws > activeResults.nieuws.length ||
      activeResults.totals.standpunten > activeResults.standpunten.length ||
      activeResults.totals.leden > activeResults.leden.length);

  return (
    <div
      role="dialog"
      aria-label={m.search.dialogAria}
      className="border-t border-black/10 bg-white shadow-[0_24px_50px_rgba(23,71,52,0.18)]"
    >
      <div className="mx-auto max-w-4xl px-4 py-5 sm:px-6 lg:px-8">
        {/* Zoekbalk met native GET-actie naar /zoeken of /en/zoeken */}
        <form
          action={localizePath("/zoeken", locale)}
          method="GET"
          role="search"
          onSubmit={() => onClose()}
          className="flex items-center gap-2.5 rounded-xl border-2 border-[#174734]/25 bg-[#FAF8F5] px-4 py-2.5 focus-within:border-[#174734] focus-within:bg-white"
        >
          {loading ? (
            <Loader2
              className="h-5 w-5 shrink-0 animate-spin text-[#FE5000]"
              aria-hidden="true"
            />
          ) : (
            <Search className="h-5 w-5 shrink-0 text-[#174734]" aria-hidden="true" />
          )}
          <label htmlFor="site-search-input" className="sr-only">
            {m.search.inputLabel}
          </label>
          <input
            ref={inputRef}
            id="site-search-input"
            name="q"
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={m.search.placeholder}
            className="w-full bg-transparent text-base text-[#1A2420] placeholder:text-[#55615C]/70 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="cursor-pointer rounded-md px-2 py-1 text-xs font-semibold text-[#55615C] hover:bg-[#F6F3EE] hover:text-[#1A2420]"
            >
              {m.search.clear}
            </button>
          )}
          <button
            type="submit"
            className="hidden cursor-pointer rounded-lg bg-[#174734] px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-[#FE5000] sm:inline-flex"
          >
            {m.search.submit}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label={m.search.closeAria}
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#55615C] transition hover:bg-[#F6F3EE] hover:text-[#174734]"
          >
            <X className="h-5 w-5" />
          </button>
        </form>

        {/* Directe live zoekresultaten */}
        <div className="mt-4 max-h-[55vh] overflow-y-auto pr-1">
          {!isSearching && (
            <p className="mb-3 text-xs font-semibold tracking-wider text-[#55615C] uppercase">
              {m.search.popularLabel}
            </p>
          )}

          {isSearching && loading ? (
            <div className="rounded-xl bg-[#F6F3EE] p-6 text-center text-sm font-medium text-[#55615C]">
              {m.search.searching}
            </div>
          ) : isSearching && activeResults.totals.all === 0 ? (
            <div className="rounded-xl bg-[#F6F3EE] p-6 text-center">
              <p className="font-semibold text-[#1A2420]">
                {m.search.noResults} &ldquo;{trimmed}&rdquo;
              </p>
              <p className="mt-1 text-sm text-[#55615C]">{m.search.tryAgain}</p>
            </div>
          ) : (
            <div className="space-y-5">
              {activeResults.standpunten.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center gap-2 text-xs font-bold tracking-wider text-[#174734] uppercase">
                    <FileText className="h-4 w-4 text-[#FE5000]" aria-hidden="true" />
                    {m.search.positions} ({activeResults.totals.standpunten})
                  </div>
                  <ul className="space-y-1.5">
                    {activeResults.standpunten.map((s) => (
                      <li key={s._id}>
                        <Link
                          href={localizePath(`/standpunten?thema=${s.slug}`, locale)}
                          onClick={onClose}
                          className="group flex items-center justify-between gap-4 rounded-xl border border-black/5 bg-[#FAF8F5] px-4 py-2.5 transition hover:border-[#FE5000]/40 hover:bg-[#F6F3EE]"
                        >
                          <div>
                            <p className="text-sm font-semibold text-[#174734] group-hover:text-[#FE5000]">
                              {s.thema}
                            </p>
                            <p className="line-clamp-1 text-xs text-[#55615C]">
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

              {activeResults.nieuws.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center gap-2 text-xs font-bold tracking-wider text-[#174734] uppercase">
                    <Newspaper className="h-4 w-4 text-[#FE5000]" aria-hidden="true" />
                    {m.search.news} ({activeResults.totals.nieuws})
                  </div>
                  <ul className="space-y-1.5">
                    {activeResults.nieuws.map((n) => (
                      <li key={n._id}>
                        <Link
                          href={localizePath(`/nieuws/${n.slug}`, locale)}
                          onClick={onClose}
                          className="group flex items-center justify-between gap-4 rounded-xl border border-black/5 bg-[#FAF8F5] px-4 py-2.5 transition hover:border-[#FE5000]/40 hover:bg-[#F6F3EE]"
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="rounded bg-[#174734]/10 px-2 py-0.5 text-[10px] font-semibold text-[#174734]">
                                {translateCategory(n.categorie, locale)}
                              </span>
                              <span className="text-[11px] text-[#55615C]">
                                {formatDate(n.datum, locale)}
                              </span>
                            </div>
                            <p className="mt-0.5 text-sm font-semibold text-[#1A2420] group-hover:text-[#FE5000]">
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

              {activeResults.leden.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center gap-2 text-xs font-bold tracking-wider text-[#174734] uppercase">
                    <Users className="h-4 w-4 text-[#FE5000]" aria-hidden="true" />
                    {m.search.people} ({activeResults.totals.leden})
                  </div>
                  <ul className="space-y-1.5">
                    {activeResults.leden.map((l) => (
                      <li key={l._id}>
                        <Link
                          href={localizePath(`/onze-mensen/${l.slug}`, locale)}
                          onClick={onClose}
                          className="group flex items-center justify-between gap-4 rounded-xl border border-black/5 bg-[#FAF8F5] px-4 py-2.5 transition hover:border-[#FE5000]/40 hover:bg-[#F6F3EE]"
                        >
                          <div>
                            <p className="text-sm font-semibold text-[#1A2420] group-hover:text-[#FE5000]">
                              {l.naam}
                            </p>
                            <p className="line-clamp-1 text-xs text-[#55615C]">
                              {l.portefeuille}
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

              {hasMoreResults && (
                <div className="pt-1 text-center">
                  <Link
                    href={localizePath(`/zoeken?q=${encodeURIComponent(trimmed)}`, locale)}
                    onClick={onClose}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#174734] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#FE5000]"
                  >
                    <span>
                      {m.search.viewAllBefore} {activeResults.totals.all}{" "}
                      {m.search.viewAllAfter}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
