import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronRight } from "lucide-react";
import { NieuwsGridClient } from "@/components/NieuwsGridClient";
import {
  getAlternateLanguages,
  isLocale,
  localizePath,
  type Locale,
} from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { getNieuwsberichten } from "@/sanity/lib/fetch";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "nl";
  const m = getMessages(locale);

  return {
    title: m.nieuwsPage.metaTitle,
    description: m.nieuwsPage.metaDescription,
    alternates: {
      canonical: localizePath("/nieuws", locale),
      ...getAlternateLanguages("/nieuws"),
    },
  };
}

export default async function NieuwsPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const m = getMessages(locale);
  const nieuws = await getNieuwsberichten(locale);

  return (
    <div className="pt-[82px] sm:pt-[104px]">
      {/* Bovenste sectie: Titel + 4-koloms nieuwsraster met paginering */}
      <section aria-labelledby="nieuws-overzicht-kop" className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#174734]/10 px-3.5 py-1.5 text-xs font-bold tracking-wider text-[#FE5000] uppercase">
              {m.nieuwsPage.eyebrow}
            </span>
            <h1
              id="nieuws-overzicht-kop"
              className="mt-4 text-4xl font-extrabold tracking-tight text-[#174734] sm:text-5xl"
            >
              {m.nieuwsPage.heading}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#55615C] sm:text-lg">
              {m.nieuwsPage.intro}
            </p>
          </div>

          <div className="mt-10">
            <NieuwsGridClient items={nieuws} />
          </div>
        </div>
      </section>

      {/* Lichtbeige sectie (#F6F3EE): Ons nieuws laat zien dat wij staan voor + 2 overlappende foto's */}
      <section
        aria-labelledby="nieuws-waarden-kop"
        className="bg-[#F6F3EE] py-16 sm:py-22"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Linkerkolom: titel, 2 kolommen met oranje vinkjes, groene knop */}
            <div className="lg:col-span-7">
              <h2
                id="nieuws-waarden-kop"
                className="text-3xl font-extrabold tracking-tight text-[#174734] sm:text-4xl"
              >
                {m.nieuwsPage.valuesHeading}
              </h2>

              <ul className="mt-7 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                {m.nieuwsPage.values.map((waarde) => (
                  <li key={waarde} className="flex items-start gap-3">
                    <span
                      className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FE5000] text-white shadow-xs"
                      aria-hidden="true"
                    >
                      <Check className="h-3.5 w-3.5 stroke-[3]" />
                    </span>
                    <span className="text-base font-semibold text-[#1A2420]">
                      {waarde}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-9">
                <Link
                  href={localizePath("/standpunten", locale)}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#174734] px-7 py-4 text-base font-bold text-white shadow-sm transition hover:bg-[#0F3325] hover:shadow-md"
                >
                  <span>{m.nieuwsPage.valuesCta}</span>
                  <ChevronRight className="h-5 w-5 text-[#FE5000]" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Rechterkolom: 2 overlappende foto's */}
            <div className="relative mx-auto w-full max-w-md pb-12 lg:col-span-5 lg:max-w-none">
              <div className="relative aspect-[4/3] w-[84%] overflow-hidden rounded-3xl bg-white shadow-lg ring-4 ring-white">
                <Image
                  src="/images/zaanstad-raadzaal.jpg"
                  alt={
                    locale === "en"
                      ? "Members of Democratisch Zaanstad in discussion with residents"
                      : "Leden van Democratisch Zaanstad in overleg met inwoners"
                  }
                  fill
                  sizes="(max-width: 1024px) 80vw, 420px"
                  className="object-cover"
                />
              </div>
              <div className="relative -mt-20 ml-auto aspect-[4/3] w-[72%] overflow-hidden rounded-3xl bg-white shadow-xl ring-4 ring-[#F6F3EE]">
                <Image
                  src="/images/zaandam-centrum.jpg"
                  alt={
                    locale === "en"
                      ? "Zaandam town centre with canal and traditional Zaanstad facades"
                      : "Zaanstad centrum met gracht en Zaanse gevels"
                  }
                  fill
                  sizes="(max-width: 1024px) 68vw, 360px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
