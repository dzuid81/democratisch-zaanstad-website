import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Info } from "lucide-react";
import {
  getAlternateLanguages,
  isLocale,
  LOCALES,
  localizePath,
  type Locale,
} from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

interface LegalDoc {
  title: string;
  updated: string;
  sections: { heading: string; body: string }[];
}

const LEGAL_PAGES_NL: Record<string, LegalDoc> = {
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

const LEGAL_PAGES_EN: Record<string, LegalDoc> = {
  statuten: {
    title: "Articles of Association",
    updated: "January 2026",
    sections: [
      {
        heading: "Democratisch Zaanstad Association",
        body: "Democratisch Zaanstad is an independent local political association based in the municipality of Zaanstad. The Articles of Association set out our purpose, democratic decision-making within the General Members' Meeting, and the responsibilities of the Party Board.",
      },
      {
        heading: "Inspection and copies",
        body: "Members and interested residents can request the full notarised deed of the Articles of Association (in Dutch) by emailing info@democratischzaanstad.nl.",
      },
    ],
  },
  hhr: {
    title: "Internal Regulations (HHR)",
    updated: "January 2026",
    sections: [
      {
        heading: "Internal rules",
        body: "The Internal Regulations set out practical rules on candidate selection for the Municipal Council, membership, working groups and the organisation of General Members' Meetings.",
      },
      {
        heading: "Transparency",
        body: "The current Internal Regulations are adopted by the General Members' Meeting and are available digitally to all members upon request.",
      },
    ],
  },
  disclaimer: {
    title: "Disclaimer",
    updated: "January 2026",
    sections: [
      {
        heading: "Accuracy of information",
        body: "Democratisch Zaanstad takes the utmost care to ensure that all information on this website is accurate and up to date. Nevertheless, no legal rights can be derived from any inaccuracies or omissions.",
      },
      {
        heading: "External links",
        body: "Democratisch Zaanstad is not responsible for the content of external websites linked from this site, such as social media platforms or municipal documents.",
      },
    ],
  },
  "privacy-policy": {
    title: "Privacy Policy",
    updated: "January 2026",
    sections: [
      {
        heading: "Careful handling of personal data (GDPR)",
        body: "Democratisch Zaanstad processes personal data strictly in accordance with the General Data Protection Regulation (GDPR). Information you submit through the contact form, newsletter or membership application is used solely for the purpose for which you provided it.",
      },
      {
        heading: "No sale to third parties",
        body: "We never sell or share your personal data with commercial third parties. You have the right to access, correct or delete your personal data at any time by contacting info@democratischzaanstad.nl.",
      },
    ],
  },
  cookiebeleid: {
    title: "Cookie Policy",
    updated: "January 2026",
    sections: [
      {
        heading: "Functional, privacy-friendly cookies",
        body: "This website uses strictly necessary, functional cookies solely to ensure the proper operation of forms and navigation. We do not place invasive advertising or tracking cookies without your explicit consent.",
      },
    ],
  },
};

function getLegalPage(slug: string, locale: Locale): LegalDoc | undefined {
  return locale === "en" ? LEGAL_PAGES_EN[slug] : LEGAL_PAGES_NL[slug];
}

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  const slugs = Object.keys(LEGAL_PAGES_NL);
  return LOCALES.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "nl";
  const m = getMessages(locale);

  const page = getLegalPage(slug, locale);
  if (!page) return { title: m.legalPage.notFoundTitle };

  const basePath = `/juridisch/${slug}`;
  return {
    title: page.title,
    alternates: {
      canonical: localizePath(basePath, locale),
      ...getAlternateLanguages(basePath),
    },
  };
}

export default async function LegalPage({ params }: PageProps) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const m = getMessages(locale);
  const page = getLegalPage(slug, locale);
  if (!page) notFound();

  return (
    <section className="bg-white pt-[calc(82px+3.5rem)] pb-14 sm:pt-[calc(104px+5rem)] sm:pb-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          href={localizePath("/", locale)}
          className="inline-flex items-center gap-2 text-sm font-bold text-[#174734] transition hover:text-[#FE5000]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{m.legalPage.backToHome}</span>
        </Link>

        <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-[#174734] sm:text-4xl">
          {page.title}
        </h1>
        <p className="mt-2 text-sm text-[#55615C]">
          {m.legalPage.lastUpdated} {page.updated}
        </p>

        {m.legalPage.bindingNotice && (
          <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#174734]/15 bg-[#EAF2EE] px-4 py-3 text-xs leading-relaxed text-[#174734]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#FE5000]" aria-hidden="true" />
            <span>{m.legalPage.bindingNotice}</span>
          </div>
        )}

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
