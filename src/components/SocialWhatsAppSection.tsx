"use client";

import React from "react";
import Image from "next/image";
import { Check, ExternalLink, MessageCircle } from "lucide-react";
import type { SiteInstellingen } from "@/types/content";

interface SocialWhatsAppSectionProps {
  settings: SiteInstellingen;
}

const WHATSAPP_BULLETS = [
  "Direct op de hoogte van belangrijke raadsbesluiten in Zaanstad",
  "Stel eenvoudig vragen of meld een knelpunt in je eigen straat",
  "Korte lijnen met onze raadsleden, zonder politieke omwegen",
];

export function SocialWhatsAppSection({ settings }: SocialWhatsAppSectionProps) {
  return (
    <div className="bg-white">
      {/* 1. Facebook-banner met luchtfoto Zaanstad + donkere overlay */}
      <section aria-labelledby="facebook-banner-kop" className="relative overflow-hidden">
        <div className="relative mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-[#174734] shadow-xl">
            <Image
              src="/images/zaanstad-luchtfoto.jpg"
              alt="Luchtfoto van Zaanstad en de rivier de Zaan"
              fill
              sizes="(max-width: 1280px) 100vw, 1216px"
              className="object-cover object-center"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#102E22]/90 via-[#174734]/80 to-[#102E22]/65"
              aria-hidden="true"
            />

            <div className="relative z-10 flex flex-col items-start justify-between gap-8 px-7 py-12 sm:px-12 sm:py-16 md:flex-row md:items-center">
              <div className="max-w-xl text-white">
                <h2
                  id="facebook-banner-kop"
                  className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
                >
                  Blijf op de hoogte!
                </h2>
                <p className="mt-3 text-base leading-relaxed text-white/90 sm:text-lg">
                  Volg onze dagelijkse updates vanuit het stadhuis, werkbezoeken in de
                  wijken en reacties op actuele Zaanse thema&apos;s via Facebook.
                </p>
                <div className="mt-7">
                  <a
                    href={settings.socials.facebook || "https://facebook.com"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-xl bg-white px-6 py-3.5 text-base font-bold text-[#174734] shadow-sm transition hover:bg-[#F6F3EE] hover:shadow-md"
                  >
                    <span>Volg ons op Facebook!</span>
                    <ExternalLink className="h-4 w-4 text-[#FE5000]" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Groot wit Facebook-icoon rechts */}
              <div
                className="flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl bg-white/12 ring-1 ring-white/25 backdrop-blur-xs sm:h-32 sm:w-32"
                aria-hidden="true"
              >
                <svg
                  className="h-14 w-14 fill-white sm:h-20 sm:w-20"
                  viewBox="0 0 24 24"
                >
                  <path d="M22 12.07C22 6.48 17.52 2 11.93 2 6.35 2 1.87 6.48 1.87 12.07c0 5.02 3.66 9.18 8.44 9.93v-7.03H7.77v-2.9h2.54V9.85c0-2.51 1.5-3.9 3.79-3.9 1.1 0 2.24.2 2.24.2v2.47h-1.26c-1.25 0-1.64.77-1.64 1.56v1.89h2.79l-.45 2.9h-2.34V22c4.78-.75 8.44-4.91 8.44-9.93z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WhatsApp-sectie: 2-koloms indeling op witte achtergrond */}
      <section
        aria-labelledby="whatsapp-sectie-kop"
        className="py-16 sm:py-22"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Linkerkolom */}
            <div>
              <h2
                id="whatsapp-sectie-kop"
                className="text-3xl font-extrabold tracking-tight text-[#174734] sm:text-4xl"
              >
                Blijf in contact met WhatsApp!
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#55615C] sm:text-lg">
                Democratisch Zaanstad is dichtbij en makkelijk bereikbaar. Via ons
                officiële WhatsApp-kanaal en fractienummer mis je niets en praat je
                eenvoudig mee.
              </p>

              <ul className="mt-6 space-y-3.5">
                {WHATSAPP_BULLETS.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3">
                    <span
                      className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FE5000]/12 text-[#FE5000]"
                      aria-hidden="true"
                    >
                      <Check className="h-4 w-4 stroke-[2.8]" />
                    </span>
                    <span className="text-base text-[#1A2420]">{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <a
                  href={settings.socials.whatsappKanaal || "https://whatsapp.com"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#174734] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#0F3325]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Kanaal</span>
                </a>
                <a
                  href={settings.socials.whatsappNummer || "https://wa.me/31612345678"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-[#174734] bg-white px-6 py-3.5 text-sm font-bold text-[#174734] transition hover:bg-[#174734] hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp nummer</span>
                </a>
              </div>
            </div>

            {/* Rechterkolom: 2x2 fotocollage met een prominent groen WhatsApp-blok */}
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#F6F3EE] shadow-xs">
                <Image
                  src="/images/zaandam-centrum.jpg"
                  alt="Centrum van Zaandam langs het water"
                  fill
                  sizes="(max-width: 1024px) 50vw, 280px"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#F6F3EE] shadow-xs">
                <Image
                  src="/images/zaanstad-buurt.jpg"
                  alt="Inwoners op een lokale markt in Zaanstad"
                  fill
                  sizes="(max-width: 1024px) 50vw, 280px"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#F6F3EE] shadow-xs">
                <Image
                  src="/images/zaanstad-groen.jpg"
                  alt="Groene polder en fietsers langs de Zaan"
                  fill
                  sizes="(max-width: 1024px) 50vw, 280px"
                  className="object-cover"
                />
              </div>
              {/* Prominent groen WhatsApp-blok */}
              <a
                href={settings.socials.whatsappKanaal || "https://whatsapp.com"}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex aspect-[4/3] flex-col items-center justify-center rounded-2xl bg-[#174734] p-5 text-center text-white shadow-md transition hover:bg-[#0F3325]"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#25D366] text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
                  <MessageCircle className="h-8 w-8 fill-white/15" aria-hidden="true" />
                </div>
                <span className="mt-3 text-base font-extrabold tracking-tight text-white">
                  Volg via WhatsApp
                </span>
                <span className="mt-0.5 text-xs text-white/80">
                  Snel, direct &amp; lokaal
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
