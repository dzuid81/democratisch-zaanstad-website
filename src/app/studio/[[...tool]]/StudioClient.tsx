"use client";

import { NextStudio } from "next-sanity/studio";
import Link from "next/link";
import config from "../../../../sanity.config";
import { isSanityConfigured } from "@/sanity/env";
import { STUDIO_FONT_CSS } from "@/sanity/theme";

const SCHEMAS = [
  {
    name: "nieuwsbericht",
    title: "Nieuwsberichten",
    fields: "titel, slug, datum, categorie-tag, afbeelding, korte samenvatting, volledige inhoud",
  },
  {
    name: "standpunt",
    title: "Standpunten",
    fields: "thema-titel, korte samenvatting, uitgebreide tekst, kernpunten, volgorde",
  },
  {
    name: "lid",
    title: "Onze mensen (Fractie & Bestuur)",
    fields: "naam, slug, portretfoto, functielabels, portefeuille, e-mailadres, socials, biografie",
  },
  {
    name: "faq",
    title: "Veelgestelde vragen (FAQ)",
    fields: "vraag, antwoord, volgorde",
  },
  {
    name: "siteInstellingen",
    title: "Site-instellingen",
    fields: "partijnaam, slogan, contactgegevens, socials, PDF verkiezingsprogramma, homepage-banners",
  },
];

export default function StudioClient() {
  if (!isSanityConfigured) {
    return (
      <div className="min-h-screen bg-[#F6F3EE] px-4 py-12 text-[#1A2420]">
        <div className="mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow-sm ring-1 ring-black/5 md:p-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#174734]/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#174734] uppercase">
            Sanity CMS Studio — Voorgeconfigureerd
          </div>
          <h1 className="mt-4 text-2xl font-bold text-[#174734] md:text-3xl">
            Koppel je Sanity-project om het CMS te activeren
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#55615C]">
            De Nederlandstalige Sanity Studio en alle content-schema&apos;s staan al klaar in
            deze applicatie. Voeg je eigen <code className="rounded bg-[#F6F3EE] px-1.5 py-0.5 text-sm font-semibold text-[#174734]">NEXT_PUBLIC_SANITY_PROJECT_ID</code> toe
            in <code className="rounded bg-[#F6F3EE] px-1.5 py-0.5 text-sm font-semibold text-[#174734]">.env.local</code> om direct
            artikelen, standpunten, leden en FAQ&apos;s te beheren.
          </p>

          <div className="mt-6 rounded-xl bg-[#174734] p-5 text-sm text-white">
            <p className="font-semibold text-white">Snelle activatie in 3 stappen:</p>
            <ol className="mt-2.5 list-decimal space-y-1.5 pl-5 text-white/90">
              <li>
                Maak gratis een project aan via{" "}
                <a
                  href="https://www.sanity.io/manage"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#FE5000] underline-offset-4 hover:text-white"
                >
                  sanity.io/manage
                </a>
                .
              </li>
              <li>
                Kopieer <code className="rounded bg-white/15 px-1.5 py-0.5">.env.example</code> naar{" "}
                <code className="rounded bg-white/15 px-1.5 py-0.5">.env.local</code> en vul je Project ID in.
              </li>
              <li>
                Voeg <code className="rounded bg-white/15 px-1.5 py-0.5">http://localhost:3000</code> (en je domein) toe onder CORS Origins in Sanity en herstart de server.
              </li>
            </ol>
          </div>

          <h2 className="mt-8 text-lg font-bold text-[#1A2420]">
            Voorgeconfigureerde Sanity-schema&apos;s
          </h2>
          <ul className="mt-3 divide-y divide-black/10 rounded-xl border border-black/10 bg-[#FAF8F5]">
            {SCHEMAS.map((s) => (
              <li key={s.name} className="p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-[#174734]">{s.title}</span>
                  <code className="rounded bg-white px-2 py-0.5 text-xs text-[#55615C] ring-1 ring-black/10">
                    {s.name}
                  </code>
                </div>
                <p className="mt-1 text-sm text-[#55615C]">{s.fields}</p>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-lg bg-[#FE5000] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#D94400]"
            >
              Terug naar de website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: STUDIO_FONT_CSS }} />
      <NextStudio config={config} />
    </>
  );
}
