"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, FileText, Newspaper, Search, Users, X } from "lucide-react";
import type { Lid, Nieuwsbericht, Standpunt } from "@/types/content";
import { formatDutchDate } from "@/lib/format";

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
  nieuws: Nieuwsbericht[];
  standpunten: Standpunt[];
  leden: Lid[];
}

/**
 * Uitklapbare zoekbalk direct onder de vaste menubalk (geen portal of opacity-animatie),
 * zodat de zoekbalk altijd direct zichtbaar onder het vergrootglas tevoorschijn komt.
 */
export function SearchOverlay({
  open,
  onClose,
  nieuws,
  standpunten,
  leden,
}: SearchOverlayProps) {
  const [query, setQuery] = useState("");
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

  const trimmed = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!trimmed) {
      return {
        standpunten: standpunten.slice(0, 4),
        nieuws: nieuws.slice(0, 3),
        leden: [] as Lid[],
      };
    }

    const matchedStandpunten = standpunten.filter(
      (s) =>
        s.thema.toLowerCase().includes(trimmed) ||
        s.korteSamenvatting.toLowerCase().includes(trimmed) ||
        s.uitgebreideTekst.some((p) => p.toLowerCase().includes(trimmed)) ||
        s.kernpunten.some((k) => k.toLowerCase().includes(trimmed))
    );

    const matchedNieuws = nieuws.filter(
      (n) =>
        n.titel.toLowerCase().includes(trimmed) ||
        n.categorie.toLowerCase().includes(trimmed) ||
        n.samenvatting.toLowerCase().includes(trimmed) ||
        n.inhoud.some((p) => p.toLowerCase().includes(trimmed))
    );

    const matchedLeden = leden.filter(
      (l) =>
        l.naam.toLowerCase().includes(trimmed) ||
        l.portefeuille.toLowerCase().includes(trimmed) ||
        l.functielabels.some((f) => f.toLowerCase().includes(trimmed))
    );

    return {
      standpunten: matchedStandpunten.slice(0, 5),
      nieuws: matchedNieuws.slice(0, 5),
      leden: matchedLeden.slice(0, 4),
    };
  }, [trimmed, standpunten, nieuws, leden]);

  const totalCount =
    results.standpunten.length + results.nieuws.length + results.leden.length;

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-label="Zoeken op Democratisch Zaanstad"
      className="border-t border-black/10 bg-white shadow-[0_24px_50px_rgba(23,71,52,0.18)]"
    >
      <div className="mx-auto max-w-4xl px-4 py-5 sm:px-6 lg:px-8">
        {/* Zoekbalk met native GET-actie naar /zoeken */}
        <form
          action="/zoeken"
          method="GET"
          role="search"
          className="flex items-center gap-2.5 rounded-xl border-2 border-[#174734]/25 bg-[#FAF8F5] px-4 py-2.5 focus-within:border-[#174734] focus-within:bg-white"
        >
          <Search className="h-5 w-5 shrink-0 text-[#174734]" aria-hidden="true" />
          <label htmlFor="site-search-input" className="sr-only">
            Zoek in nieuwsberichten, standpunten en leden
          </label>
          <input
            ref={inputRef}
            id="site-search-input"
            name="q"
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Zoek op onderwerp, wijk, nieuws, persoon of standpunt..."
            className="w-full bg-transparent text-base text-[#1A2420] placeholder:text-[#55615C]/70 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="cursor-pointer rounded-md px-2 py-1 text-xs font-semibold text-[#55615C] hover:bg-[#F6F3EE] hover:text-[#1A2420]"
            >
              Wissen
            </button>
          )}
          <button
            type="submit"
            className="hidden cursor-pointer rounded-lg bg-[#174734] px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-[#FE5000] sm:inline-flex"
          >
            Zoeken
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Sluit zoekbalk"
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#55615C] transition hover:bg-[#F6F3EE] hover:text-[#174734]"
          >
            <X className="h-5 w-5" />
          </button>
        </form>

        {/* Directe live zoekresultaten */}
        <div className="mt-4 max-h-[55vh] overflow-y-auto pr-1">
          {!trimmed && (
            <p className="mb-3 text-xs font-semibold tracking-wider text-[#55615C] uppercase">
              Populaire thema&apos;s en recent nieuws
            </p>
          )}

          {trimmed && totalCount === 0 ? (
            <div className="rounded-xl bg-[#F6F3EE] p-6 text-center">
              <p className="font-semibold text-[#1A2420]">
                Geen resultaten gevonden voor &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-sm text-[#55615C]">
                Probeer een ander trefwoord, zoals <em>wonen</em>, <em>verkeer</em>,{" "}
                <em>groen</em> of <em>Krommenie</em>.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {results.standpunten.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center gap-2 text-xs font-bold tracking-wider text-[#174734] uppercase">
                    <FileText className="h-4 w-4 text-[#FE5000]" aria-hidden="true" />
                    Standpunten ({results.standpunten.length})
                  </div>
                  <ul className="space-y-1.5">
                    {results.standpunten.map((s) => (
                      <li key={s._id}>
                        <Link
                          href={`/standpunten?thema=${s.slug}`}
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

              {results.nieuws.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center gap-2 text-xs font-bold tracking-wider text-[#174734] uppercase">
                    <Newspaper className="h-4 w-4 text-[#FE5000]" aria-hidden="true" />
                    Nieuwsberichten ({results.nieuws.length})
                  </div>
                  <ul className="space-y-1.5">
                    {results.nieuws.map((n) => (
                      <li key={n._id}>
                        <Link
                          href={`/nieuws/${n.slug}`}
                          onClick={onClose}
                          className="group flex items-center justify-between gap-4 rounded-xl border border-black/5 bg-[#FAF8F5] px-4 py-2.5 transition hover:border-[#FE5000]/40 hover:bg-[#F6F3EE]"
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="rounded bg-[#174734]/10 px-2 py-0.5 text-[10px] font-semibold text-[#174734]">
                                {n.categorie}
                              </span>
                              <span className="text-[11px] text-[#55615C]">
                                {formatDutchDate(n.datum)}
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

              {results.leden.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center gap-2 text-xs font-bold tracking-wider text-[#174734] uppercase">
                    <Users className="h-4 w-4 text-[#FE5000]" aria-hidden="true" />
                    Onze mensen ({results.leden.length})
                  </div>
                  <ul className="space-y-1.5">
                    {results.leden.map((l) => (
                      <li key={l._id}>
                        <Link
                          href={`/onze-mensen/${l.slug}`}
                          onClick={onClose}
                          className="group flex items-center justify-between gap-4 rounded-xl border border-black/5 bg-[#FAF8F5] px-4 py-2.5 transition hover:border-[#FE5000]/40 hover:bg-[#F6F3EE]"
                        >
                          <div>
                            <p className="text-sm font-semibold text-[#1A2420] group-hover:text-[#FE5000]">
                              {l.naam}
                            </p>
                            <p className="text-xs text-[#55615C]">{l.portefeuille}</p>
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
    </div>
  );
}
