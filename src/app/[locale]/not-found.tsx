"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Compass, Newspaper, Search } from "lucide-react";
import { localizePath } from "@/i18n/config";
import { useLocale, useMessages } from "@/i18n/LocaleContext";

export default function LocaleNotFound() {
  const locale = useLocale();
  const m = useMessages();

  return (
    <div className="flex min-h-[75vh] items-center justify-center bg-[#F6F3EE] px-4 pt-[calc(82px+3rem)] pb-20 sm:px-6 sm:pt-[calc(104px+4rem)] lg:px-8">
      <div className="w-full max-w-2xl rounded-3xl bg-white p-8 text-center shadow-sm ring-1 ring-black/8 sm:p-12">
        <span className="inline-block rounded-full bg-[#FE5000]/10 px-4 py-1.5 text-xs font-extrabold tracking-wider text-[#FE5000] uppercase">
          {m.notFound.eyebrow} · 404
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#174734] sm:text-4xl">
          {m.notFound.heading}
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-base leading-relaxed text-[#55615C]">
          {m.notFound.body}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href={localizePath("/", locale)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#174734] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#FE5000]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{m.notFound.homeCta}</span>
          </Link>
          <Link
            href={localizePath("/standpunten", locale)}
            className="inline-flex items-center gap-2 rounded-xl border-2 border-[#174734] bg-white px-5 py-2.5 text-sm font-bold text-[#174734] transition hover:border-[#FE5000] hover:bg-[#FE5000] hover:text-white"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span>{m.nav.standpunten}</span>
          </Link>
          <Link
            href={localizePath("/nieuws", locale)}
            className="inline-flex items-center gap-2 rounded-xl border-2 border-[#174734] bg-white px-5 py-2.5 text-sm font-bold text-[#174734] transition hover:border-[#FE5000] hover:bg-[#FE5000] hover:text-white"
          >
            <Newspaper className="h-4 w-4" aria-hidden="true" />
            <span>{m.nav.nieuws}</span>
          </Link>
          <Link
            href={localizePath("/zoeken", locale)}
            className="inline-flex items-center gap-2 rounded-xl border-2 border-[#174734] bg-white px-5 py-2.5 text-sm font-bold text-[#174734] transition hover:border-[#FE5000] hover:bg-[#FE5000] hover:text-white"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            <span>{m.search.submit}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
