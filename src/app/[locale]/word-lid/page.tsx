import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Check, Quote } from "lucide-react";
import { WordLidForm } from "@/components/WordLidForm";
import {
  getAlternateLanguages,
  isLocale,
  localizePath,
  type Locale,
} from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { getSiteInstellingen } from "@/sanity/lib/fetch";

export const dynamic = "force-dynamic";

interface WordLidPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    status?: string;
    fout?: string;
    naam?: string;
    betaalmethode?: string;
    modus?: string;
    ref?: string;
  }>;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "nl";
  const m = getMessages(locale);

  return {
    title: m.wordLidPage.metaTitle,
    description: m.wordLidPage.metaDescription,
    alternates: {
      canonical: localizePath("/word-lid", locale),
      ...getAlternateLanguages("/word-lid"),
    },
  };
}

export default async function WordLidPage({
  params,
  searchParams,
}: WordLidPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const m = getMessages(locale);
  const [settings, sp] = await Promise.all([
    getSiteInstellingen(locale),
    searchParams,
  ]);

  return (
    <div className="pt-[82px] sm:pt-[104px]">
      {/* Bovenste sectie (2 kolommen) */}
      <section aria-labelledby="word-lid-kop" className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Linkerkolom */}
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full bg-[#FE5000]/10 px-3.5 py-1.5 text-xs font-bold tracking-wider text-[#FE5000] uppercase">
                {m.wordLidPage.eyebrow}
              </span>
              <h1
                id="word-lid-kop"
                className="mt-4 text-4xl font-extrabold tracking-tight text-[#174734] sm:text-5xl"
              >
                {m.wordLidPage.heading}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#55615C] sm:text-lg">
                {m.wordLidPage.intro}
              </p>

              {/* 4 opsommingspunten */}
              <ul className="mt-6 space-y-3.5">
                {m.wordLidPage.benefits.map((punt) => (
                  <li key={punt} className="flex items-start gap-3">
                    <span
                      className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FE5000] text-white"
                      aria-hidden="true"
                    >
                      <Check className="h-3.5 w-3.5 stroke-[3]" />
                    </span>
                    <span className="text-base text-[#1A2420]">{punt}</span>
                  </li>
                ))}
              </ul>

              {/* Informatie over contributie */}
              <div className="mt-7 rounded-2xl border border-[#174734]/15 bg-[#174734]/[0.04] p-5">
                <h2 className="text-base font-extrabold text-[#174734]">
                  {m.wordLidPage.duesHeading}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#55615C]">
                  {m.wordLidPage.duesTextBefore}{" "}
                  <strong className="text-[#1A2420]">
                    {m.wordLidPage.duesAmount}
                  </strong>
                  , {m.wordLidPage.duesTextMid}{" "}
                  <strong className="text-[#1A2420]">iDEAL</strong>{" "}
                  {m.wordLidPage.duesOr}{" "}
                  <strong className="text-[#1A2420]">
                    {m.wordLidPage.duesDirectDebit}
                  </strong>{" "}
                  {m.wordLidPage.duesTextAfter}
                </p>
              </div>

              {/* Lichtbeige quote-blok (#F6F3EE) met aanhalingstekens */}
              <blockquote className="mt-6 rounded-2xl bg-[#F6F3EE] p-6">
                <div className="flex items-start gap-3.5">
                  <Quote
                    className="h-7 w-7 shrink-0 text-[#FE5000]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-base leading-relaxed font-semibold text-[#174734] italic">
                      &ldquo;{m.wordLidPage.quote}&rdquo;
                    </p>
                    <footer className="mt-2 text-xs font-bold tracking-wide text-[#55615C] uppercase">
                      {m.wordLidPage.quoteAuthor}
                    </footer>
                  </div>
                </div>
              </blockquote>
            </div>

            {/* Rechterkolom: grote afgeronde luchtfoto Zaanstad */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-[#F6F3EE] shadow-xl ring-1 ring-black/5 sm:aspect-[4/4]">
                <Image
                  src="/images/zaanstad-luchtfoto.jpg"
                  alt={
                    locale === "en"
                      ? "Aerial view of Zaanstad, the river Zaan and surrounding green polders"
                      : "Luchtfoto van Zaanstad, de Zaan en de groene polders"
                  }
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 580px"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#174734]/85 via-[#174734]/30 to-transparent p-7 text-white">
                  <p className="text-sm font-bold tracking-wider text-[#FE5000] uppercase">
                    {m.wordLidPage.photoBadge}
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-white">
                    {m.wordLidPage.photoCaption}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Onderste sectie op lichtbeige achtergrond (#F6F3EE): aanmeldformulier */}
      <section
        id="aanmelden"
        aria-labelledby="aanmeldformulier-kop"
        className="scroll-mt-28 bg-[#F6F3EE] py-16 sm:py-22"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2
              id="aanmeldformulier-kop"
              className="text-3xl font-extrabold tracking-tight text-[#174734] sm:text-4xl"
            >
              {m.wordLidPage.formSectionHeading}
            </h2>
            <p className="mt-3 text-base text-[#55615C]">
              {m.wordLidPage.formSectionIntro}
            </p>
          </div>

          <div className="mt-10">
            <WordLidForm
              opzegEmail={settings.opzegEmail}
              status={sp.status}
              fout={sp.fout}
              naam={sp.naam}
              betaalmethode={sp.betaalmethode}
              modus={sp.modus}
              referentie={sp.ref}
              locale={locale}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
