import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Check, ChevronRight, Download, ExternalLink } from "lucide-react";
import { StandpuntenClient } from "@/components/StandpuntenClient";
import {
  getAlternateLanguages,
  isLocale,
  localizePath,
  type Locale,
} from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import {
  getKernStandpunten,
  getSiteInstellingen,
  getStandpunten,
} from "@/sanity/lib/fetch";

export const dynamic = "force-dynamic";

interface StandpuntenPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ thema?: string; wijk?: string }>;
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
    title: m.standpuntenPage.metaTitle,
    description: m.standpuntenPage.metaDescription,
    alternates: {
      canonical: localizePath("/standpunten", locale),
      ...getAlternateLanguages("/standpunten"),
    },
  };
}

export default async function StandpuntenPage({
  params,
  searchParams,
}: StandpuntenPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const m = getMessages(locale);
  const [{ thema, wijk }, settings, standpunten, kernen] = await Promise.all([
    searchParams,
    getSiteInstellingen(locale),
    getStandpunten(locale),
    getKernStandpunten(locale),
  ]);

  return (
    <div className="pt-[82px] sm:pt-[104px]">
      {/* 1. Bovenste sectie: Links Verkiezingsprogramma + PDF-knop, Rechts asymmetrische 2x2 fotocollage */}
      <section
        id="verkiezingsprogramma"
        aria-labelledby="verkiezingsprogramma-kop"
        className="bg-white py-14 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Linkerkolom */}
            <div className="lg:col-span-6">
              <h1
                id="verkiezingsprogramma-kop"
                className="text-4xl leading-tight font-normal tracking-tight text-[#1A2420] sm:text-5xl"
              >
                {m.standpuntenPage.manifestoHeadingTop}
                <br />
                <span className="font-semibold text-[#174734]">
                  {m.standpuntenPage.manifestoPeriod}
                </span>
              </h1>
              <p className="mt-5 text-[15.5px] leading-relaxed text-[#2C3531]">
                {m.standpuntenPage.manifestoP1}
              </p>
              <p className="mt-4 text-[15.5px] leading-relaxed text-[#2C3531]">
                {m.standpuntenPage.manifestoP2}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={settings.verkiezingsprogrammaPdfUrl}
                  download="verkiezingsprogramma-democratisch-zaanstad.pdf"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-[#174734] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#FE5000] hover:shadow-md sm:text-base"
                >
                  <Download className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{m.standpuntenPage.downloadCta}</span>
                </a>
                <a
                  href={settings.verkiezingsprogrammaPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-xl border-2 border-[#174734] bg-white px-6 py-3 text-sm font-bold text-[#174734] shadow-xs transition hover:border-[#FE5000] hover:bg-[#FE5000] hover:text-white hover:shadow-md sm:text-base"
                >
                  <ExternalLink className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{m.standpuntenPage.openWindowCta}</span>
                </a>
              </div>

              {m.standpuntenPage.pdfLanguageNote && (
                <p className="mt-3 text-xs text-[#55615C]">
                  {m.standpuntenPage.pdfLanguageNote}
                </p>
              )}
            </div>

            {/* Rechterkolom: asymmetrische 2x2 fotocollage */}
            <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:col-span-6">
              <div className="flex flex-col gap-3.5 sm:gap-4">
                <div className="relative h-[155px] overflow-hidden rounded-xl bg-[#F6F3EE] shadow-sm sm:h-[175px]">
                  <Image
                    src="/images/zaanse-gevels-wapens.webp"
                    alt={
                      locale === "en"
                        ? "Traditional green Zaanse gables with historic village coats of arms"
                        : "Groene Zaanse gevels met historische dorpswapens in Zaanstad"
                    }
                    fill
                    sizes="(max-width: 1024px) 50vw, 280px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="relative h-[240px] overflow-hidden rounded-xl bg-[#F6F3EE] shadow-sm sm:h-[275px]">
                  <Image
                    src="/images/zaanse-schans-huisje-water.webp"
                    alt={
                      locale === "en"
                        ? "Traditional green Zaanse wooden house and bridge along the water"
                        : "Groen Zaans houten huisje met bruggetje langs het water"
                    }
                    fill
                    sizes="(max-width: 1024px) 50vw, 280px"
                    className="object-cover object-center"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3.5 sm:gap-4">
                <div className="relative h-[240px] overflow-hidden rounded-xl bg-[#F6F3EE] shadow-sm sm:h-[275px]">
                  <Image
                    src="/images/zaanse-molen-water.webp"
                    alt={
                      locale === "en"
                        ? "Historic Zaanse windmill along the river Zaan"
                        : "Historische Zaanse windmolen langs de Zaan"
                    }
                    fill
                    sizes="(max-width: 1024px) 50vw, 280px"
                    className="object-cover object-center"
                  />
                </div>
                <div className="relative h-[155px] overflow-hidden rounded-xl bg-[#F6F3EE] shadow-sm sm:h-[175px]">
                  <Image
                    src="/images/zaanse-huisjes-weide.webp"
                    alt={
                      locale === "en"
                        ? "Traditional green Zaanse wooden houses and meadow with visitors"
                        : "Groene Zaanse houten huisjes langs een groene weide in Zaanstad"
                    }
                    fill
                    sizes="(max-width: 1024px) 50vw, 280px"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2 & 3. Onze standpunten (tabs) + Standpunten per kern */}
      <StandpuntenClient
        standpunten={standpunten}
        wijken={kernen}
        initialThema={thema}
        initialWijk={wijk}
        locale={locale}
      />

      {/* 4. Sectie "Wij staan gewoon voor:" op licht warm beige (#F6F3EE) */}
      <section
        aria-labelledby="wij-staan-voor-kop"
        className="bg-[#F6F3EE] py-16 sm:py-22"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Linkerkolom: titel, 2 kolommen met oranje vinkjes, groene knop */}
            <div className="lg:col-span-7">
              <h2
                id="wij-staan-voor-kop"
                className="text-3xl font-normal tracking-tight text-[#1A2420] sm:text-4xl"
              >
                {m.standpuntenPage.weStandForHeading}
              </h2>

              <ul className="mt-7 grid grid-cols-1 gap-x-6 gap-y-3.5 sm:grid-cols-2">
                {m.nieuwsPage.values.map((punt) => (
                  <li key={punt} className="flex items-start gap-2.5">
                    <span
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FE5000] text-white shadow-xs"
                      aria-hidden="true"
                    >
                      <Check className="h-3 w-3 stroke-[3]" />
                    </span>
                    <span className="text-[15px] leading-snug text-[#1A2420]">
                      {punt}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <a
                  href="#onze-standpunten"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#174734] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#0F3325] hover:shadow-md"
                >
                  <span>{m.standpuntenPage.viewPositionsCta}</span>
                  <ChevronRight className="h-4 w-4 text-white" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Rechterkolom: 2 overlappende foto's */}
            <div className="relative mx-auto w-full max-w-md pt-2 pb-4 lg:col-span-5 lg:max-w-none">
              <div className="relative ml-auto aspect-[16/10] w-[82%] overflow-hidden rounded-xl bg-white shadow-lg">
                <Image
                  src="/images/zaanse-gevels-zaandam.webp"
                  alt={
                    locale === "en"
                      ? "Traditional green Zaanse facades in the centre of Zaandam"
                      : "Karakteristieke groene Zaanse gevels in het centrum van Zaandam"
                  }
                  fill
                  sizes="(max-width: 1024px) 80vw, 400px"
                  className="object-cover object-top"
                />
              </div>
              <div className="relative z-10 -mt-20 aspect-[4/3] w-[54%] overflow-hidden rounded-xl bg-white shadow-xl ring-2 ring-white/80">
                <Image
                  src="/images/zaanse-huisje-avond-water.webp"
                  alt={
                    locale === "en"
                      ? "Traditional green Zaanse house reflected in the water at dusk with wooden bridge"
                      : "Groen Zaans huisje weerspiegeld in het water bij avondschemering met bruggetje"
                  }
                  fill
                  sizes="(max-width: 1024px) 55vw, 260px"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
