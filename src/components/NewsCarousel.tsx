"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { Nieuwsbericht } from "@/types/content";
import { formatDate, getCategoryColor } from "@/lib/format";
import { localizePath } from "@/i18n/config";
import { useLocale, useMessages } from "@/i18n/LocaleContext";
import { translateCategory } from "@/i18n/messages";

interface NewsCarouselProps {
  items: Nieuwsbericht[];
}

export function NewsCarousel({ items }: NewsCarouselProps) {
  const locale = useLocale();
  const m = useMessages();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(25);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateProgress = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setProgress(100);
      setCanPrev(false);
      setCanNext(false);
      return;
    }
    const ratio = el.scrollLeft / maxScroll;
    // Minimale zichtbare balklengte van 18% zodat de voortgangsbalk altijd strak oogt
    setProgress(18 + ratio * 82);
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < maxScroll - 8);
  }, []);

  useEffect(() => {
    updateProgress();
    window.addEventListener("resize", updateProgress);
    return () => window.removeEventListener("resize", updateProgress);
  }, [updateProgress]);

  const scrollByCards = (direction: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = Math.max(300, el.clientWidth * 0.72);
    el.scrollBy({ left: direction * distance, behavior: "smooth" });
  };

  return (
    <section
      aria-labelledby="nieuws-carrousel-kop"
      className="bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Kop + navigatiepijlen */}
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2
              id="nieuws-carrousel-kop"
              className="text-3xl font-extrabold tracking-tight text-[#174734] sm:text-4xl"
            >
              {m.newsCarousel.heading}
            </h2>
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => scrollByCards(-1)}
              disabled={!canPrev}
              aria-label={m.newsCarousel.prevAria}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 text-[#174734] transition hover:border-[#174734] hover:bg-[#174734] hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCards(1)}
              disabled={!canNext}
              aria-label={m.newsCarousel.nextAria}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 text-[#174734] transition hover:border-[#174734] hover:bg-[#174734] hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Horizontaal scrollbare rij met vierkante kaarten */}
        <div
          ref={scrollRef}
          onScroll={updateProgress}
          className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2"
          tabIndex={0}
          aria-label={m.newsCarousel.carouselAria}
        >
          {items.slice(0, 8).map((item) => (
            <article
              key={item._id}
              className="group w-[275px] shrink-0 snap-start sm:w-[300px] lg:w-[310px]"
            >
              <Link
                href={localizePath(`/nieuws/${item.slug}`, locale)}
                className="block focus-visible:rounded-2xl"
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#F6F3EE] shadow-xs ring-1 ring-black/5">
                  <Image
                    src={item.afbeelding}
                    alt={item.afbeeldingAlt}
                    fill
                    sizes="(max-width: 640px) 275px, 310px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  {/* Gekleurd categorie-label linksboven in de foto */}
                  <span
                    className={`absolute top-3.5 left-3.5 rounded-lg px-3 py-1 text-xs font-bold tracking-wide shadow-sm ${getCategoryColor(
                      item.categorie
                    )}`}
                  >
                    {translateCategory(item.categorie, locale)}
                  </span>
                </div>

                <div className="mt-4">
                  <h3 className="line-clamp-2 text-lg leading-snug font-bold text-[#1A2420] transition-colors group-hover:text-[#FE5000]">
                    {item.titel}
                  </h3>
                  <time
                    dateTime={item.datum}
                    className="mt-2 block text-sm font-medium text-[#55615C]"
                  >
                    {formatDate(item.datum, locale)}
                  </time>
                </div>
              </Link>
            </article>
          ))}
        </div>

        {/* Voortgangsbalk + Meer nieuws link */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="h-1.5 w-full max-w-md overflow-hidden rounded-full bg-[#E6E1D9]"
            aria-hidden="true"
          >
            <div
              className="h-full rounded-full bg-[#FE5000] transition-all duration-150 ease-out"
              style={{ width: `${Math.min(100, Math.max(15, progress))}%` }}
            />
          </div>

          <Link
            href={localizePath("/nieuws", locale)}
            className="group inline-flex items-center gap-2 self-end text-base font-bold text-[#174734] transition hover:text-[#FE5000] sm:self-auto"
          >
            <span>{m.newsCarousel.moreNews}</span>
            <ArrowRight
              className="h-5 w-5 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
