"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, FileDown } from "lucide-react";
import type { Standpunt } from "@/types/content";
import { localizePath } from "@/i18n/config";
import { useLocale, useMessages } from "@/i18n/LocaleContext";

interface PrioritiesGridProps {
  standpunten: Standpunt[];
}

export function PrioritiesGrid({ standpunten }: PrioritiesGridProps) {
  const locale = useLocale();
  const m = useMessages();
  // Exact 11 prioriteiten-tegels + 12e tegel voor Verkiezingsprogramma (4x3 raster)
  const items = standpunten.slice(0, 11);

  return (
    <section
      aria-labelledby="prioriteiten-kop"
      className="bg-[#174734] py-18 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="prioriteiten-kop"
            className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
          >
            {m.priorities.heading}
          </h2>
          <p className="mt-3 text-lg font-medium text-white/85">
            {m.priorities.subheading}
          </p>
        </div>

        {/* 4x3 raster (responsive: 1x12 mobiel -> 2x6 tablet -> 4x3 desktop) */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {items.map((item) => (
            <div
              key={item._id}
              className="group flex flex-col justify-between rounded-2xl border border-white/12 bg-white/[0.08] p-6 backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.14]"
            >
              <div>
                <h3 className="text-lg font-bold tracking-tight text-white">
                  {item.thema}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/82">
                  {item.korteSamenvatting}
                </p>
              </div>
              <div className="mt-5 pt-2">
                <Link
                  href={localizePath(`/standpunten?thema=${item.slug}`, locale)}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-white transition hover:text-[#FE5000]"
                >
                  <span>{m.priorities.readMore}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          ))}

          {/* 12e tegel rechtsonder: contrasterend licht warm beige (#F6F3EE) voor Verkiezingsprogramma */}
          <div className="group flex flex-col justify-between rounded-2xl bg-[#F6F3EE] p-6 text-[#1A2420] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg">
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#174734] text-white">
                <FileDown className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-xl font-extrabold tracking-tight text-[#174734]">
                {m.priorities.manifestoTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#55615C]">
                {m.priorities.manifestoDescription}
              </p>
            </div>
            <div className="mt-5 pt-2">
              <Link
                href={localizePath("/standpunten#verkiezingsprogramma", locale)}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FE5000] transition hover:text-[#D94400]"
              >
                <span>{m.priorities.manifestoCta}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
