"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { Nieuwsbericht } from "@/types/content";
import { formatDutchDate, getCategoryColor } from "@/lib/format";

interface NieuwsGridClientProps {
  items: Nieuwsbericht[];
}

const ITEMS_PER_PAGE = 8;

export function NieuwsGridClient({ items }: NieuwsGridClientProps) {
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

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  const goToPage = (page: number) => {
    setCurrentPage(page);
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
        aria-label="Filter nieuws op categorie"
      >
        {categories.map((cat) => {
          const isActive = cat === selectedCategory;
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
              {cat}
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
              href={`/nieuws/${item.slug}`}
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
                {item.categorie}
              </span>
            </Link>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <Link href={`/nieuws/${item.slug}`}>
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
                  href={`/nieuws/${item.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-bold text-[#FE5000] transition hover:text-[#D94400]"
                >
                  <span>Lees verder</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <time dateTime={item.datum} className="text-xs font-medium text-[#55615C]">
                  {formatDutchDate(item.datum)}
                </time>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Werkende DZ Groen paginering (Vorige · 1, 2, 3 · Volgende) */}
      {totalPages > 1 && (
        <nav
          aria-label="Paginering nieuwsberichten"
          className="mt-12 flex flex-wrap items-center justify-center gap-2"
        >
          {safePage > 1 && (
            <button
              type="button"
              onClick={() => goToPage(safePage - 1)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#174734] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#0F3325] hover:shadow-md"
            >
              <ChevronLeft className="h-4 w-4 text-[#FE5000]" aria-hidden="true" />
              <span>Vorige</span>
            </button>
          )}

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
            const isCurrent = pageNum === safePage;
            return (
              <button
                key={pageNum}
                type="button"
                onClick={() => goToPage(pageNum)}
                aria-current={isCurrent ? "page" : undefined}
                className={`flex h-10 min-w-10 items-center justify-center rounded-xl px-3 text-sm font-bold transition ${
                  isCurrent
                    ? "bg-[#174734] text-white shadow-sm"
                    : "border border-black/10 bg-white text-[#1A2420] hover:border-[#174734] hover:text-[#174734]"
                }`}
              >
                {pageNum}
              </button>
            );
          })}

          {safePage < totalPages && (
            <button
              type="button"
              onClick={() => goToPage(safePage + 1)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#174734] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#0F3325] hover:shadow-md"
            >
              <span>Volgende</span>
              <ChevronRight className="h-4 w-4 text-[#FE5000]" aria-hidden="true" />
            </button>
          )}
        </nav>
      )}
    </div>
  );
}
