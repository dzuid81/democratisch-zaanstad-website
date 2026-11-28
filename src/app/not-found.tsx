import React from "react";
import Link from "next/link";
import { ArrowLeft, Compass, Newspaper, Search } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-[#F6F3EE] px-4 py-20 sm:px-6 lg:px-8">
      <div className="w-full max-w-2xl rounded-3xl bg-white p-8 text-center shadow-sm ring-1 ring-black/8 sm:p-12">
        <span className="inline-block rounded-full bg-[#FE5000]/10 px-4 py-1.5 text-xs font-extrabold tracking-wider text-[#FE5000] uppercase">
          Pagina niet gevonden · 404
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#174734] sm:text-4xl">
          Deze pagina bestaat helaas niet (meer)
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-base leading-relaxed text-[#55615C]">
          Mogelijk is het adres gewijzigd of bevat de link een typefout. Ga
          gerust terug naar de startpagina of gebruik de zoekfunctie.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-[#174734] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#FE5000]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Naar de startpagina</span>
          </Link>
          <Link
            href="/standpunten"
            className="inline-flex items-center gap-2 rounded-xl border-2 border-[#174734] bg-white px-5 py-2.5 text-sm font-bold text-[#174734] transition hover:border-[#FE5000] hover:bg-[#FE5000] hover:text-white"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span>Standpunten</span>
          </Link>
          <Link
            href="/nieuws"
            className="inline-flex items-center gap-2 rounded-xl border-2 border-[#174734] bg-white px-5 py-2.5 text-sm font-bold text-[#174734] transition hover:border-[#FE5000] hover:bg-[#FE5000] hover:text-white"
          >
            <Newspaper className="h-4 w-4" aria-hidden="true" />
            <span>Nieuws</span>
          </Link>
          <Link
            href="/zoeken"
            className="inline-flex items-center gap-2 rounded-xl border-2 border-[#174734] bg-white px-5 py-2.5 text-sm font-bold text-[#174734] transition hover:border-[#FE5000] hover:bg-[#FE5000] hover:text-white"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            <span>Zoeken</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
