import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

const LEGAL_PAGES: Record<
  string,
  { title: string; updated: string; sections: { heading: string; body: string }[] }
> = {
  statuten: {
    title: "Statuten",
    updated: "Januari 2026",
    sections: [
      {
        heading: "Vereniging Democratisch Zaanstad",
        body: "Democratisch Zaanstad is een onafhankelijke lokale politieke vereniging, gevestigd in de gemeente Zaanstad. De statuten leggen het doel, de democratische besluitvorming binnen de Algemene Ledenvergadering en de taken van het bestuur vast.",
      },
      {
        heading: "Inzage en opvragen",
        body: "Leden en geïnteresseerden kunnen de volledige notariële akte van de statuten opvragen via info@democratischzaanstad.nl.",
      },
    ],
  },
  hhr: {
    title: "Huishoudelijk Reglement (HHR)",
    updated: "Januari 2026",
    sections: [
      {
        heading: "Interne spelregels",
        body: "In het Huishoudelijk Reglement zijn de praktische afspraken vastgelegd over de kandidaatstelling voor de gemeenteraad, het lidmaatschap, werkgroepen en de organisatie van ledenvergaderingen.",
      },
      {
        heading: "Transparantie",
        body: "Het actuele Huishoudelijk Reglement wordt vastgesteld door de Algemene Ledenvergadering en is op verzoek digitaal beschikbaar voor alle leden.",
      },
    ],
  },
  disclaimer: {
    title: "Disclaimer",
    updated: "Januari 2026",
    sections: [
      {
        heading: "Zorgvuldigheid",
        body: "Democratisch Zaanstad besteedt de uiterste zorg aan de betrouwbaarheid en actualiteit van alle informatie op deze website. Desondanks kunnen er geen rechten worden ontleend aan eventuele onjuistheden of onvolledigheden.",
      },
      {
        heading: "Externe verwijzingen",
        body: "Voor inhoud op externe websites waarnaar wordt verwezen (zoals sociale media of gemeentelijke stukken) is Democratisch Zaanstad niet verantwoordelijk.",
      },
    ],
  },
  "privacy-policy": {
    title: "Privacy Policy",
    updated: "Januari 2026",
    sections: [
      {
        heading: "Zorgvuldige omgang met persoonsgegevens (AVG)",
        body: "Democratisch Zaanstad verwerkt persoonsgegevens uitsluitend conform de Algemene Verordening Gegevensbescherming (AVG). Gegevens die je invult via het contactformulier, de nieuwsbrief of het lidmaatschapsformulier worden alleen gebruikt voor het doel waarvoor je ze hebt verstrekt.",
      },
      {
        heading: "Geen verkoop aan derden",
        body: "Wij verkopen of verstrekken je persoonsgegevens nooit aan commerciële partijen. Je hebt te allen tijde recht op inzage, correctie of verwijdering van je gegevens via info@democratischzaanstad.nl.",
      },
    ],
  },
  cookiebeleid: {
    title: "Cookiebeleid",
    updated: "Januari 2026",
    sections: [
      {
        heading: "Functionele en privacyvriendelijke cookies",
        body: "Deze website maakt uitsluitend gebruik van strikt noodzakelijke, functionele cookies om de werking van formulieren en navigatie te garanderen. Wij plaatsen geen invasieve advertentie- of trackingcookies zonder je uitdrukkelijke toestemming.",
      },
    ],
  },
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return Object.keys(LEGAL_PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = LEGAL_PAGES[slug];
  if (!page) return { title: "Pagina niet gevonden" };
  return { title: page.title };
}

export default async function LegalPage({ params }: PageProps) {
  const { slug } = await params;
  const page = LEGAL_PAGES[slug];
  if (!page) notFound();

  return (
    <section className="bg-white pt-[calc(82px+3.5rem)] pb-14 sm:pt-[calc(104px+5rem)] sm:pb-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#174734] transition hover:text-[#FE5000]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Terug naar de homepage</span>
        </Link>

        <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-[#174734] sm:text-4xl">
          {page.title}
        </h1>
        <p className="mt-2 text-sm text-[#55615C]">Laatst bijgewerkt: {page.updated}</p>

        <div className="mt-8 space-y-6 rounded-3xl bg-[#F6F3EE] p-7 sm:p-10">
          {page.sections.map((sec) => (
            <div key={sec.heading}>
              <h2 className="text-xl font-bold text-[#174734]">{sec.heading}</h2>
              <p className="mt-2 text-base leading-relaxed text-[#55615C]">
                {sec.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
