"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import type { SiteInstellingen } from "@/types/content";
import { localizePath } from "@/i18n/config";
import { useLocale, useMessages } from "@/i18n/LocaleContext";

interface HeroProps {
  settings: SiteInstellingen;
}

export function Hero({ settings }: HeroProps) {
  const locale = useLocale();
  const m = useMessages();

  return (
    <section
      aria-label={m.hero.sectionAria}
      className="bg-white pt-14 sm:pt-20"
    >
      <h1 className="sr-only">{m.hero.srHeading}</h1>

      {/* Zaanstad-panoramafoto uitgelijnd op de menubalk (max-w-7xl) met strak afgeronde hoeken */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative h-[290px] w-full overflow-hidden rounded-2xl bg-[#F6F3EE] shadow-[0_16px_40px_rgba(23,71,52,0.12)] sm:h-[420px] sm:rounded-3xl md:h-[490px] lg:h-[560px] xl:h-[620px]">
          <Image
            src="/images/hero-zaanstad.webp"
            alt={m.hero.imageAlt}
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1216px"
            className="object-cover object-[72%_18%] sm:object-[50%_15%]"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/18 to-transparent"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Twee overlappende groene banners: bovenste ~20% over de onderkant van het groepsfoto-kader, onderste ~80% op wit */}
      <div className="relative z-20 mx-auto -mt-10 max-w-6xl px-4 sm:-mt-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {/* Linker banner: Pantone Groen 567 (#174734) */}
          <div className="group flex flex-col justify-between rounded-2xl bg-[#174734] p-7 text-white shadow-[0_18px_40px_rgba(23,71,52,0.18)] transition-transform duration-300 hover:-translate-y-1 sm:p-9">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                {settings.linkerBanner.titel}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-white/90">
                {settings.linkerBanner.tekst}
              </p>
            </div>
            <div className="mt-7">
              <Link
                href={localizePath(settings.linkerBanner.linkUrl, locale)}
                className="inline-flex items-center gap-2 text-base font-bold text-white underline-offset-4 transition hover:underline"
              >
                <span>{settings.linkerBanner.linkTekst}</span>
                <ArrowRight
                  className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Rechter banner: Pantone Groen 567 (#174734) */}
          <div className="group flex flex-col justify-between rounded-2xl bg-[#174734] p-7 text-white shadow-[0_18px_40px_rgba(23,71,52,0.18)] transition-transform duration-300 hover:-translate-y-1 sm:p-9">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                {settings.rechterBanner.titel}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-white/90">
                {settings.rechterBanner.tekst}
              </p>
            </div>
            <div className="mt-7">
              <Link
                href={localizePath(settings.rechterBanner.linkUrl, locale)}
                className="inline-flex items-center gap-2 text-base font-bold text-white underline-offset-4 transition hover:underline"
              >
                <span>{settings.rechterBanner.linkTekst}</span>
                <ArrowRight
                  className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Kernstandpunten-knop direct gecentreerd onder de banners */}
      <div className="bg-white px-4 pt-9 pb-14 text-center sm:px-6 lg:px-8">
        <Link
          href={localizePath("/standpunten#wijken", locale)}
          className="inline-flex items-center gap-2.5 rounded-xl bg-[#174734] px-7 py-4 text-base font-bold text-white shadow-sm transition hover:bg-[#0F3325] hover:shadow-md active:scale-[0.99]"
        >
          <MapPin className="h-5 w-5 text-[#FE5000]" aria-hidden="true" />
          <span>{m.hero.ctaPerPlace}</span>
        </Link>
      </div>
    </section>
  );
}
