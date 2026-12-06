"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Mail } from "lucide-react";
import type { Lid } from "@/types/content";
import { getRoleBadgeStyle } from "@/lib/format";
import { localizePath } from "@/i18n/config";
import { useLocale, useMessages } from "@/i18n/LocaleContext";
import { translateRole } from "@/i18n/messages";

interface MemberCarouselProps {
  leden: Lid[];
}

export function MemberCarousel({ leden }: MemberCarouselProps) {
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
    const distance = Math.max(280, el.clientWidth * 0.72);
    el.scrollBy({ left: direction * distance, behavior: "smooth" });
  };

  return (
    <section
      aria-labelledby="leden-carrousel-kop"
      className="bg-[#F6F3EE] py-16 sm:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2
              id="leden-carrousel-kop"
              className="text-3xl font-extrabold tracking-tight text-[#174734] sm:text-4xl"
            >
              {m.membersCarousel.heading}
            </h2>
            <p className="mt-2 text-base text-[#55615C]">
              {m.membersCarousel.subheading}
            </p>
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => scrollByCards(-1)}
              disabled={!canPrev}
              aria-label={m.membersCarousel.prevAria}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white text-[#174734] transition hover:border-[#174734] hover:bg-[#174734] hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCards(1)}
              disabled={!canNext}
              aria-label={m.membersCarousel.nextAria}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white text-[#174734] transition hover:border-[#174734] hover:bg-[#174734] hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Horizontaal scrollbare rij met portretkaarten */}
        <div
          ref={scrollRef}
          onScroll={updateProgress}
          className="no-scrollbar mt-9 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2"
          tabIndex={0}
          aria-label={m.membersCarousel.carouselAria}
        >
          {leden.map((lid) => (
            <article
              key={lid._id}
              className="group flex w-[265px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl bg-white shadow-xs ring-1 ring-black/5 transition hover:shadow-md sm:w-[285px]"
            >
              <Link
                href={localizePath(`/onze-mensen/${lid.slug}`, locale)}
                className="relative aspect-[3/4] w-full overflow-hidden bg-gradient-to-b from-[#EDE8E0] to-[#DFD8CC]"
              >
                <Image
                  src={lid.portretfoto}
                  alt={`${m.membersCarousel.portraitAlt} ${lid.naam}`}
                  fill
                  sizes="(max-width: 640px) 265px, 285px"
                  className="object-cover object-bottom transition-transform duration-500 ease-out group-hover:scale-105"
                />
                {/* Gekleurde functielabels bovenin de foto */}
                <div className="absolute top-3 right-3 left-3 flex flex-wrap gap-1.5">
                  {lid.functielabels.map((label) => (
                    <span
                      key={label}
                      className={`rounded-md px-2.5 py-1 text-[11px] font-bold tracking-wide shadow-sm ${getRoleBadgeStyle(
                        label
                      )}`}
                    >
                      {translateRole(label, locale)}
                    </span>
                  ))}
                </div>
              </Link>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <Link href={localizePath(`/onze-mensen/${lid.slug}`, locale)}>
                    <h3 className="text-lg font-extrabold text-[#1A2420] transition-colors group-hover:text-[#FE5000]">
                      {lid.naam}
                    </h3>
                  </Link>
                  <p className="mt-1.5 line-clamp-2 text-sm leading-snug text-[#55615C]">
                    {lid.portefeuille}
                  </p>
                </div>

                <a
                  href={`mailto:${lid.email}`}
                  className="mt-4 inline-flex items-center gap-1.5 truncate text-xs font-semibold text-[#174734] transition hover:text-[#FE5000]"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{lid.email}</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Voortgangsbalk + Even voorstellen link */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="h-1.5 w-full max-w-md overflow-hidden rounded-full bg-black/10"
            aria-hidden="true"
          >
            <div
              className="h-full rounded-full bg-[#FE5000] transition-all duration-150 ease-out"
              style={{ width: `${Math.min(100, Math.max(15, progress))}%` }}
            />
          </div>

          <Link
            href={localizePath("/onze-mensen", locale)}
            className="group inline-flex items-center gap-2 self-end text-base font-bold text-[#174734] transition hover:text-[#FE5000] sm:self-auto"
          >
            <span>{m.membersCarousel.meetTeam}</span>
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
