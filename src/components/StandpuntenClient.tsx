import React from "react";
import { Check, MapPin, Quote } from "lucide-react";
import type { Standpunt, WijkStandpunt } from "@/types/content";
import type { Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { FallbackNotice } from "./FallbackNotice";

interface StandpuntenClientProps {
  standpunten: Standpunt[];
  wijken: WijkStandpunt[];
  initialThema?: string;
  initialWijk?: string;
  locale?: Locale;
}

const DEFAULT_QUOTES_NL: Record<string, string> = {
  "wonen-en-erfpacht":
    "Wonen gaat niet alleen over stenen, maar over een zeker en betaalbaar thuis in jouw eigen buurt.",
  "veiligheid-en-handhaving":
    "Veiligheid is de basis van jouw vrijheid en vraagt om zichtbare handhavers die daadkrachtig en eerlijk optreden.",
  "zorg-en-jeugd":
    "Zorg hoort dichtbij en mensgericht te zijn, zodat ieder kind en elke inwoner op tijd hulp krijgt.",
  "verkeer-en-parkeren":
    "We kiezen voor haalbare stappen en veilige straten in plaats van grote beloftes die nooit uitkomen.",
  "economie-en-ondernemen":
    "Lokale ondernemers verdienen een betrouwbare gemeente die meedenkt en zorgt voor ruimte, bereikbaarheid en minder regels.",
  "afval-en-openbare-ruimte":
    "Een schone, hele en toegankelijke buurt is geen luxe, maar de basis om fijn te wonen.",
  "natuur-landbouw-en-energie":
    "We houden Zaanstad groen en leefbaar door boeren te steunen en verduurzaming altijd betaalbaar te houden.",
  "cultuur-erfgoed-en-toerisme":
    "Cultuur en toerisme zijn er in de eerste plaats om Zaanstad levendig en sterk te houden.",
  "sport-verenigingen-en-recreatie":
    "Vrijwilligers en verenigingen zijn het kloppend hart van onze buurten en verdienen steun in plaats van papierwerk.",
  "asiel-en-opvang":
    "Solidariteit werkt alleen als opvang menswaardig is én past bij wat Zaanstad en haar buurten aankunnen.",
  "bestuur-financien-en-inspraak":
    "Vertrouwen groeit als de gemeente zuinig omgaat met jouw geld en jouw ideeën zichtbaar serieus neemt.",
};

const DEFAULT_QUOTES_EN: Record<string, string> = {
  "wonen-en-erfpacht":
    "Housing is not just about bricks and mortar, but about a secure and affordable home in your own neighbourhood.",
  "veiligheid-en-handhaving":
    "Safety is the foundation of your freedom and requires visible enforcement officers who act firmly and fairly.",
  "zorg-en-jeugd":
    "Care should be close by and people-focused, so every child and resident receives timely support.",
  "verkeer-en-parkeren":
    "We choose achievable steps and safe streets over grand promises that never materialise.",
  "economie-en-ondernemen":
    "Local entrepreneurs deserve a reliable municipality that thinks along and provides space, accessibility and less red tape.",
  "afval-en-openbare-ruimte":
    "A clean, well-maintained and accessible neighbourhood is not a luxury, but the basis of good living.",
  "natuur-landbouw-en-energie":
    "We keep Zaanstad green and liveable by supporting farmers and keeping the energy transition affordable.",
  "cultuur-erfgoed-en-toerisme":
    "Culture and tourism exist first and foremost to keep Zaanstad vibrant and strong.",
  "sport-verenigingen-en-recreatie":
    "Volunteers and clubs are the beating heart of our villages and neighbourhoods and deserve support instead of paperwork.",
  "asiel-en-opvang":
    "Solidarity only works when reception is humane and matches what Zaanstad and its neighbourhoods can sustain.",
  "bestuur-financien-en-inspraak":
    "Trust grows when the municipality spends your money carefully and visibly takes your ideas seriously.",
};

function toSafeId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, "-");
}

export function StandpuntenClient({
  standpunten,
  wijken,
  initialThema,
  initialWijk,
  locale = "nl",
}: StandpuntenClientProps) {
  const m = getMessages(locale);
  const defaultQuotes = locale === "en" ? DEFAULT_QUOTES_EN : DEFAULT_QUOTES_NL;

  const defaultThemaSlug =
    initialThema && standpunten.some((s) => s.slug === initialThema)
      ? initialThema
      : standpunten[0]?.slug || "";

  const defaultWijkId =
    initialWijk && wijken.some((w) => w.id === initialWijk)
      ? initialWijk
      : wijken[0]?.id || "";

  // Dynamische pure-CSS :has() regels voor directe 0ms tab- en kernwissel zonder paginaherlading (en zonder JS-afhankelijkheid)
  const themaCss = standpunten
    .map((item) => {
      const safe = toSafeId(item.slug);
      return `
        .dz-thema-tabs:has(#thema-radio-${safe}:checked) .dz-thema-panel[data-thema="${safe}"] { display: block; }
        .dz-thema-tabs:has(#thema-radio-${safe}:checked) label[for="thema-radio-${safe}"] {
          background-color: #174734;
          color: #FFFFFF;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
        }
      `;
    })
    .join("\n");

  const kernCss = wijken
    .map((w) => {
      const safe = toSafeId(w.id);
      return `.dz-kern-tabs:has(#kern-radio-${safe}:checked) .dz-kern-panel[data-kern="${safe}"] { display: block; }`;
    })
    .join("\n");

  const tabStyles = `
    .dz-thema-panel { display: none; }
    .dz-kern-panel { display: none; }
    ${themaCss}
    ${kernCss}
  `;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: tabStyles }} />

      {/* Interactieve Standpunten-sectie (0ms wissel zonder herladen via pure CSS radio-tabs) */}
      <section
        id="onze-standpunten"
        aria-labelledby="standpunten-tabs-kop"
        className="dz-thema-tabs relative scroll-mt-28 border-t border-black/5 bg-[#FAF9F7] py-16 sm:py-22"
      >
        {/* Verborgen radio-inputs (hidden voorkomt ongewenste scroll-jump bij klikken op label) */}
        {standpunten.map((item) => {
          const safe = toSafeId(item.slug);
          return (
            <input
              key={item._id}
              type="radio"
              name="dz-thema-selector"
              id={`thema-radio-${safe}`}
              defaultChecked={item.slug === defaultThemaSlug}
              className="hidden"
            />
          );
        })}

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2
            id="standpunten-tabs-kop"
            className="text-center text-3xl font-normal tracking-tight text-[#1A2420] sm:text-4xl lg:text-[42px]"
          >
            {m.standpuntenPage.positionsHeading}
          </h2>

          <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Linkerkolom: strakke beige/oranje tablijst + DZ-logo eronder */}
            <div className="lg:col-span-4">
              <div
                role="tablist"
                aria-label={m.standpuntenPage.tablistAria}
                className="flex flex-col gap-1.5"
              >
                {standpunten.map((item) => {
                  const safe = toSafeId(item.slug);
                  return (
                    <label
                      key={item._id}
                      htmlFor={`thema-radio-${safe}`}
                      className="block w-full cursor-pointer rounded-md bg-[#EFECE7] px-5 py-3 text-left text-[15px] font-semibold text-[#1A2420] transition-colors select-none hover:bg-[#E5DFD6] hover:text-[#174734]"
                    >
                      {item.thema}
                    </label>
                  );
                })}
              </div>

              {/* Officieel DZ-logo gecentreerd onder de tablijst */}
              <div className="mt-8 hidden justify-center lg:flex" aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/logo-dz-official.png?v=2"
                  alt=""
                  width={156}
                  height={142}
                  className="h-auto w-[156px] object-contain opacity-95"
                />
              </div>
            </div>

            {/* Rechterkolom: open leesweergave voor het gekozen thema */}
            <div className="lg:col-span-8">
              {standpunten.map((item) => {
                const safe = toSafeId(item.slug);
                const quoteText =
                  item.quote ||
                  defaultQuotes[item.slug] ||
                  m.standpuntenPage.defaultQuote;

                return (
                  <article
                    key={item._id}
                    data-thema={safe}
                    className="dz-thema-panel space-y-6"
                  >
                    {locale === "en" && item.isFallbackToDutch && (
                      <FallbackNotice />
                    )}

                    <div>
                      <h3 className="text-2xl font-extrabold tracking-tight text-[#1A2420] sm:text-3xl">
                        {item.thema}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed font-medium text-[#1A2420] sm:text-[17px]">
                        {item.korteSamenvatting}
                      </p>
                    </div>

                    {/* Uitgebreide tekst met heldere subkop */}
                    <div className="space-y-4">
                      <h4 className="text-xl font-bold text-[#174734]">
                        {m.standpuntenPage.courseHeading}
                      </h4>
                      <div className="space-y-4 text-[15.5px] leading-relaxed text-[#2C3531]">
                        {item.uitgebreideTekst.map((paragraaf, i) => (
                          <p key={i}>{paragraaf}</p>
                        ))}
                      </div>
                    </div>

                    {/* Concrete actiepunten */}
                    {item.kernpunten.length > 0 && (
                      <div className="pt-1">
                        <h4 className="text-xl font-bold text-[#174734]">
                          {m.standpuntenPage.actionPointsHeading}
                        </h4>
                        <ul className="mt-3.5 space-y-2.5">
                          {item.kernpunten.map((punt) => (
                            <li key={punt} className="flex items-start gap-3">
                              <span
                                className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FE5000] text-white"
                                aria-hidden="true"
                              >
                                <Check className="h-3.5 w-3.5 stroke-[3]" />
                              </span>
                              <span className="text-[15.5px] leading-relaxed text-[#1A2420]">
                                {punt}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Lichtbeige quote-blok onderaan */}
                    <blockquote className="mt-6 flex items-start gap-4 rounded-xl bg-[#EFECE7] px-6 py-5">
                      <Quote
                        className="mt-0.5 h-8 w-8 shrink-0 text-[#FE5000]"
                        aria-hidden="true"
                      />
                      <p className="text-[15.5px] leading-relaxed font-medium text-[#1A2420]">
                        {quoteText}
                      </p>
                    </blockquote>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Standpunten per kern (0ms wissel van alleen de banner onder de knoppen, zonder paginaherlading) */}
      <section
        id="wijken"
        aria-labelledby="wijkstandpunten-kop"
        className="dz-kern-tabs relative scroll-mt-28 bg-white py-16 sm:py-20"
      >
        {/* Verborgen radio-inputs (hidden voorkomt ongewenste scroll-jump bij klikken op label) */}
        {wijken.map((w) => {
          const safe = toSafeId(w.id);
          return (
            <input
              key={w.id}
              type="radio"
              name="dz-kern-selector"
              id={`kern-radio-${safe}`}
              defaultChecked={w.id === defaultWijkId}
              className="hidden"
            />
          );
        })}

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-sm font-bold text-[#FE5000]">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>{m.standpuntenPage.placesEyebrow}</span>
            </div>
            <h2
              id="wijkstandpunten-kop"
              className="mt-2 text-3xl font-extrabold tracking-tight text-[#174734] sm:text-4xl"
            >
              {m.standpuntenPage.placesHeading}
            </h2>
            <p className="mt-2.5 text-base text-[#55615C]">
              {m.standpuntenPage.placesIntro}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {wijken.map((w) => {
              const safe = toSafeId(w.id);
              return (
                <label
                  key={w.id}
                  htmlFor={`kern-radio-${safe}`}
                  className="cursor-pointer rounded-xl border-2 border-[#174734] bg-white px-4 py-2.5 text-sm font-bold text-[#174734] transition select-none hover:border-[#FE5000] hover:bg-[#FE5000] hover:text-white"
                >
                  {w.wijk}
                </label>
              );
            })}
          </div>

          {wijken.map((w) => {
            const safe = toSafeId(w.id);
            return (
              <div
                key={w.id}
                data-kern={safe}
                className="dz-kern-panel mt-8 rounded-3xl border border-black/5 bg-[#F6F3EE] p-7 sm:p-10"
              >
                {locale === "en" && w.isFallbackToDutch && (
                  <FallbackNotice className="mb-5" />
                )}
                <h3 className="text-2xl font-extrabold text-[#174734]">
                  {w.wijk}
                </h3>
                <p className="mt-2 max-w-3xl text-base leading-relaxed text-[#55615C]">
                  {w.samenvatting}
                </p>
                <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                  {w.speerpunten.map((sp) => (
                    <li
                      key={sp}
                      className="flex items-start gap-3 rounded-2xl bg-white p-5 shadow-xs ring-1 ring-black/5"
                    >
                      <span
                        className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FE5000]/12 text-[#FE5000]"
                        aria-hidden="true"
                      >
                        <Check className="h-4 w-4 stroke-[2.8]" />
                      </span>
                      <span className="text-sm leading-relaxed font-medium text-[#1A2420]">
                        {sp}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
