"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { Nieuwsbericht } from "@/types/content";
import { formatDate, getCategoryColor } from "@/lib/format";
import { localizePath } from "@/i18n/config";
import { useLocale, useMessages } from "@/i18n/LocaleContext";
import { translateCategory } from "@/i18n/messages";

interface NieuwsGridClientProps {
  items: Nieuwsbericht[];
}

const ITEMS_PER_PAGE = 8;

type PaginationItem = number | "ellipsis-left" | "ellipsis-right";

function getPaginationItems(currentPage: number, totalPages: number): PaginationItem[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  if (currentPage <= 3) {
    return [1, 2, 3, 4, "ellipsis-right", totalPages];
  }

  if (currentPage === 4) {
    return [1, 2, 3, 4, 5, "ellipsis-right", totalPages];
  }

  if (currentPage >= totalPages - 2) {
    return [1, "ellipsis-left", totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
  }

  if (currentPage === totalPages - 3) {
    return [1, "ellipsis-left", totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
  }

  return [
    1,
    "ellipsis-left",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "ellipsis-right",
    totalPages,
  ];
}

export function NieuwsGridClient({ items }: NieuwsGridClientProps) {
  const locale = useLocale();
  const m = useMessages();
  const [selectedCategory, setSelectedCategory] = useState<string>("Alle");
  const [currentPage, setCurrentPage] = useState<number>(1);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((item) => item.categorie)));
    return ["Alle", ...unique];
  }, [items]);

  const filteredItems = useMemo(() => {
    if (selectedCategory === "Alle") return items;
    return items.filter((item) => item.categorie === selectedCategory);
  }, [items, selectedCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedItems = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredItems.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredItems, safePage]);

  const paginationItems = useMemo(
    () => getPaginationItems(safePage, totalPages),
    [safePage, totalPages]
  );

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  const goToPage = (page: number) => {
    const clamped = Math.max(1, Math.min(totalPages, page));
    if (clamped === safePage) return;
    setCurrentPage(clamped);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 180, behavior: "smooth" });
    }
  };

  return (
    <div>
      {/* Subtiele categorie-filter */}
      <div
        className="mb-8 flex flex-wrap items-center gap-2"
        role="group"
        aria-label={m.nieuwsPage.filterAria}
      >
        {categories.map((cat) => {
          const isActive = cat === selectedCategory;
          const displayLabel =
            cat === "Alle"
              ? m.nieuwsPage.allCategories
              : translateCategory(cat, locale);
          return (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              aria-pressed={isActive}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                isActive
                  ? "bg-[#174734] text-white shadow-xs"
                  : "bg-[#F6F3EE] text-[#1A2420] hover:bg-[#174734]/10 hover:text-[#174734]"
              }`}
            >
              {displayLabel}
            </button>
          );
        })}
      </div>

      {/* 4-koloms nieuwsraster */}
      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
        {paginatedItems.map((item) => (
          <article
            key={item._id}
            className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-xs ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <Link
              href={localizePath(`/nieuws/${item.slug}`, locale)}
              className="relative aspect-[4/3] w-full overflow-hidden bg-[#F6F3EE]"
            >
              <Image
                src={item.afbeelding}
                alt={item.afbeeldingAlt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <span
                className={`absolute top-3 left-3 rounded-lg px-2.5 py-1 text-xs font-bold shadow-sm ${getCategoryColor(
                  item.categorie
                )}`}
              >
                {translateCategory(item.categorie, locale)}
              </span>
            </Link>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <Link href={localizePath(`/nieuws/${item.slug}`, locale)}>
                  <h2 className="line-clamp-3 text-lg leading-snug font-extrabold text-[#1A2420] transition-colors group-hover:text-[#FE5000]">
                    {item.titel}
                  </h2>
                </Link>
                <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#55615C]">
                  {item.samenvatting}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between gap-2 border-t border-black/5 pt-4">
                <Link
                  href={localizePath(`/nieuws/${item.slug}`, locale)}
                  className="inline-flex items-center gap-1 text-sm font-bold text-[#FE5000] transition hover:text-[#D94400]"
                >
                  <span>{m.nieuwsPage.readMore}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <time dateTime={item.datum} className="text-xs font-medium text-[#55615C]">
                  {formatDate(item.datum, locale)}
                </time>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Compacte DZ Groen paginering (mobiel: Vorige · Pagina X van Y · Volgende | desktop: met puntjes) */}
      {totalPages > 1 && (
        <nav aria-label={m.nieuwsPage.paginationAria} className="mt-12">
          {/* Mobiele variant (< 640 px) */}
          <div className="flex items-center justify-between gap-3 sm:hidden">
            <button
              type="button"
              onClick={() => goToPage(safePage - 1)}
              disabled={safePage <= 1}
              aria-label={m.nieuwsPage.prevAria}
              className="inline-flex min-h-[44px] items-center gap-1 rounded-xl bg-[#174734] px-3.5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#0F3325] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4 text-[#FE5000]" aria-hidden="true" />
              <span>{m.nieuwsPage.prev}</span>
            </button>

            <span className="text-sm font-medium text-[#55615C] tabular-nums">
              {m.nieuwsPage.page}{" "}
              <strong className="font-bold text-[#174734]">{safePage}</strong>{" "}
              {m.nieuwsPage.of}{" "}
              <strong className="font-bold text-[#1A2420]">{totalPages}</strong>
            </span>

            <button
              type="button"
              onClick={() => goToPage(safePage + 1)}
              disabled={safePage >= totalPages}
              aria-label={m.nieuwsPage.nextAria}
              className="inline-flex min-h-[44px] items-center gap-1 rounded-xl bg-[#174734] px-3.5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#0F3325] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span>{m.nieuwsPage.next}</span>
              <ChevronRight className="h-4 w-4 text-[#FE5000]" aria-hidden="true" />
            </button>
          </div>

          {/* Tablet- en desktopvariant (>= 640 px) */}
          <div className="hidden items-center justify-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => goToPage(safePage - 1)}
              disabled={safePage <= 1}
              aria-label={m.nieuwsPage.prevAria}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#174734] px-4 text-sm font-bold text-white shadow-sm transition hover:bg-[#0F3325] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-[#174734] disabled:hover:shadow-sm"
            >
              <ChevronLeft className="h-4 w-4 text-[#FE5000]" aria-hidden="true" />
              <span>{m.nieuwsPage.prev}</span>
            </button>

            {paginationItems.map((entry) => {
              if (entry === "ellipsis-left" || entry === "ellipsis-right") {
                return (
                  <span
                    key={entry}
                    aria-hidden="true"
                    className="flex h-10 min-w-8 items-center justify-center px-1 text-sm font-bold text-[#55615C] select-none"
                  >
                    &hellip;
                  </span>
                );
              }

              const isCurrent = entry === safePage;
              return (
                <button
                  key={entry}
                  type="button"
                  onClick={() => goToPage(entry)}
                  aria-current={isCurrent ? "page" : undefined}
                  aria-label={`${m.nieuwsPage.page} ${entry}`}
                  className={`flex h-10 min-w-10 items-center justify-center rounded-xl px-3 text-sm font-bold tabular-nums transition ${
                    isCurrent
                      ? "bg-[#174734] text-white shadow-sm"
                      : "border border-[#E4DED5] bg-white text-[#1A2420] hover:border-[#174734] hover:bg-[#FAF8F5] hover:text-[#174734]"
                  }`}
                >
                  {entry}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => goToPage(safePage + 1)}
              disabled={safePage >= totalPages}
              aria-label={m.nieuwsPage.nextAria}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#174734] px-4 text-sm font-bold text-white shadow-sm transition hover:bg-[#0F3325] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-[#174734] disabled:hover:shadow-sm"
            >
              <span>{m.nieuwsPage.next}</span>
              <ChevronRight className="h-4 w-4 text-[#FE5000]" aria-hidden="true" />
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}
