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

interface LegalBullet {
  label?: string;
  text: string;
}

interface LegalSection {
  heading: string;
  body: string;
  bullets?: LegalBullet[];
  after?: string;
}

interface LegalDoc {
  title: string;
  updated: string;
  sections: LegalSection[];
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
    title: "Privacyverklaring",
    updated: "December 2026",
    sections: [
      {
        heading: "1. Wie zijn wij?",
        body: "Democratisch Zaanstad is een onafhankelijke lokale politieke vereniging in de gemeente Zaanstad. Wij gaan zorgvuldig en transparant om met jouw persoonsgegevens en houden ons aan de Algemene Verordening Gegevensbescherming (AVG).",
        bullets: [
          { label: "Vereniging:", text: "Democratisch Zaanstad" },
          { label: "Bezoekadres:", text: "Stadhuisplein 100, 1506 MZ Zaandam" },
          { label: "Postadres:", text: "Postbus 1420, 1500 AK Zaandam" },
          {
            label: "E-mailadres voor privacyvragen:",
            text: "info@democratischzaanstad.nl",
          },
          {
            label: "E-mailadres ledenadministratie:",
            text: "ledenadministratie@democratischzaanstad.nl",
          },
        ],
      },
      {
        heading: "2. Welke gegevens verwerken wij en waarom?",
        body: "Wij verwerken alleen gegevens die je zelf aan ons geeft of die nodig zijn om de website goed te laten werken:",
        bullets: [
          {
            label: "Contactformulier en e-mail:",
            text: "Wanneer je ons een bericht stuurt, gebruiken wij jouw naam, e-mailadres en bericht uitsluitend om je vraag te beantwoorden of contact met je op te nemen.",
          },
          {
            label: "Lidmaatschap (via ClubCollect):",
            text: "Wanneer je lid wordt van Democratisch Zaanstad, vul je jouw persoons- en betaalgegevens in via het officiële aanmeldformulier van ClubCollect. Wij gebruiken deze gegevens voor de ledenadministratie, het innen van de jaarlijkse contributie (€ 30,00 per kalenderjaar) en uitnodigingen voor de Algemene Ledenvergadering en bijeenkomsten.",
          },
          {
            label: "Donaties (via ClubCollect):",
            text: "Wanneer je een donatie doet via de donatiemodule op onze website, verwerken wij via ClubCollect je naam, e-mailadres, donatiebedrag en betaalgegevens om de betaling veilig af te handelen en voor onze financiële administratie.",
          },
          {
            label: "Websitebezoek en statistieken (Google Analytics 4):",
            text: "Alleen als je daar via onze cookiebanner uitdrukkelijk toestemming voor geeft, meten wij algemene bezoekersstatistieken (zoals welke pagina's het meest worden gelezen) om onze website te verbeteren.",
          },
        ],
      },
      {
        heading: "3. Bijzondere aandacht voor politieke voorkeur",
        body: "Lidmaatschap of een donatie aan een politieke partij kan iets zeggen over je politieke opvatting. Onder de AVG zijn dit bijzondere persoonsgegevens. Democratisch Zaanstad behandelt deze gegevens extra vertrouwelijk: wij gebruiken ze uitsluitend voor onze eigen verenigingsactiviteiten en delen ze nooit met andere organisaties of commerciële partijen zonder jouw uitdrukkelijke toestemming, tenzij wij daartoe wettelijk verplicht zijn.",
      },
      {
        heading: "4. Met welke partijen werken wij samen?",
        body: "Wij verkopen jouw gegevens nooit. Voor het goed laten functioneren van onze website en administratie maken wij gebruik van betrouwbare dienstverleners (verwerkers) waarmee wij verwerkersovereenkomsten afsluiten:",
        bullets: [
          {
            label: "ClubCollect:",
            text: "voor het verwerken van lidmaatschapsaanmeldingen, contributies en donaties.",
          },
          {
            label: "Google Firebase / Google Cloud (regio Nederland / Europa):",
            text: "voor het veilig hosten van onze website.",
          },
          {
            label: "Sanity:",
            text: "voor het beheren van nieuwsberichten, standpunten en profielteksten op de website.",
          },
          {
            label: "E-maildienstverlener:",
            text: "voor het veilig bezorgen van berichten uit het contactformulier.",
          },
          {
            label: "Google Analytics (alleen na toestemming):",
            text: "voor geanonimiseerde en geaggregeerde bezoekersstatistieken.",
          },
        ],
      },
      {
        heading: "5. Hoe lang bewaren wij jouw gegevens?",
        body: "Wij bewaren gegevens niet langer dan nodig is:",
        bullets: [
          {
            label: "Contactberichten:",
            text: "zo lang als nodig is om je vraag of melding goed af te handelen, en daarna maximaal 1 jaar.",
          },
          {
            label: "Ledenadministratie:",
            text: "gedurende je lidmaatschap en na opzegging alleen zolang de wet dat voorschrijft.",
          },
          {
            label: "Financiële gegevens (contributies en donaties):",
            text: "7 jaar op grond van de wettelijke fiscale bewaarplicht.",
          },
          {
            label: "Analytische gegevens (Google Analytics):",
            text: "maximaal 14 maanden.",
          },
        ],
      },
      {
        heading: "6. Beveiliging",
        body: "Onze website gebruikt een beveiligde verbinding (HTTPS/SSL) en passende technische maatregelen om persoonsgegevens te beschermen tegen verlies of onbevoegde toegang.",
      },
      {
        heading: "7. Jouw rechten",
        body: "Je hebt onder de AVG altijd het recht om:",
        bullets: [
          { text: "je persoonsgegevens in te zien;" },
          { text: "onjuiste gegevens te laten corrigeren;" },
          {
            text: "je gegevens te laten verwijderen (voor zover wettelijke bewaarplichten dat toelaten);",
          },
          {
            text: "bezwaar te maken tegen verwerking of eerder gegeven toestemming in te trekken.",
          },
        ],
        after:
          "Stuur hiervoor een e-mail naar info@democratischzaanstad.nl (of voor lidmaatschapszaken naar ledenadministratie@democratischzaanstad.nl). Wij reageren uiterlijk binnen 4 weken. Kom je er met ons niet uit, dan kun je een klacht indienen bij de Autoriteit Persoonsgegevens (autoriteitpersoonsgegevens.nl).",
      },
    ],
  },
  cookiebeleid: {
    title: "Cookiebeleid",
    updated: "December 2026",
    sections: [
      {
        heading: "1. Wat zijn cookies?",
        body: "Cookies zijn kleine tekstbestandjes die je browser opslaat wanneer je onze website bezoekt. Ze zorgen ervoor dat de website goed werkt of helpen ons te begrijpen welke pagina's bezoekers interessant vinden.",
      },
      {
        heading: "2. Strikt noodzakelijke (functionele) cookies — altijd actief",
        body: "Deze cookies zijn nodig om de website en formulieren veilig te laten werken. Hiervoor is volgens de wet geen toestemming nodig:",
        bullets: [
          {
            label: "Taalkeuze en cookievoorkeur:",
            text: "onthoudt of je de website in het Nederlands of Engels bekijkt en welke keuze je in de cookiebanner hebt gemaakt.",
          },
          {
            label: "ClubCollect-donatiemodule:",
            text: "wanneer je de donatiemodule op de voorpagina gebruikt, plaatst ClubCollect noodzakelijke sessiecookies om het formulier en de betaalstap veilig te laten verlopen.",
          },
        ],
      },
      {
        heading: "3. Analytische cookies (Google Analytics 4) — alleen na toestemming",
        body: "Als je in de cookiebanner kiest voor Accepteren, plaatsen wij analytische cookies van Google Analytics 4 (_ga en _ga_*, bewaartermijn maximaal 14 maanden). Hiermee zien wij bijvoorbeeld hoeveel bezoekers de website krijgt en welke standpunten of nieuwsberichten het meest worden gelezen. Wij gebruiken deze gegevens niet voor advertenties en delen ze niet met advertentienetwerken.",
        after:
          "Kies je voor Alleen noodzakelijk, dan worden er geen Google Analytics-cookies geplaatst.",
      },
      {
        heading: "4. Externe links",
        body: "Op onze website staan links naar onze social-mediakanalen (zoals Facebook, X, Instagram, LinkedIn en YouTube) en naar de aanmeldpagina van ClubCollect. Zodra je op zo'n link klikt en onze website verlaat, geldt het privacy- en cookiebeleid van die betreffende partij.",
      },
      {
        heading: "5. Cookievoorkeuren wijzigen of cookies verwijderen",
        body: "Zodra de cookiebanner actief is, kun je je keuze op elk moment aanpassen via de link Cookie-instellingen onderaan iedere pagina van de website. Daarnaast kun je cookies altijd zelf verwijderen of blokkeren via de instellingen van je eigen browser.",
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
    updated: "December 2026",
    sections: [
      {
        heading: "1. Who are we?",
        body: "Democratisch Zaanstad is an independent local political association in the municipality of Zaanstad. We handle your personal data carefully and transparently in accordance with the General Data Protection Regulation (GDPR).",
        bullets: [
          { label: "Association:", text: "Democratisch Zaanstad" },
          {
            label: "Visiting address:",
            text: "Stadhuisplein 100, 1506 MZ Zaandam",
          },
          {
            label: "Postal address:",
            text: "Postbus 1420, 1500 AK Zaandam",
          },
          {
            label: "Email for privacy enquiries:",
            text: "info@democratischzaanstad.nl",
          },
          {
            label: "Email for membership administration:",
            text: "ledenadministratie@democratischzaanstad.nl",
          },
        ],
      },
      {
        heading: "2. What data do we process and why?",
        body: "We only process data that you provide to us yourself or that is necessary for the website to work properly:",
        bullets: [
          {
            label: "Contact form and email:",
            text: "When you send us a message, we use your name, email address and message solely to answer your question or get in touch with you.",
          },
          {
            label: "Membership (via ClubCollect):",
            text: "When you join Democratisch Zaanstad, you enter your personal and payment details via the official ClubCollect registration form. We use this information for membership administration, collecting the annual membership fee (€ 30.00 per calendar year) and sending invitations to General Members' Meetings and events.",
          },
          {
            label: "Donations (via ClubCollect):",
            text: "When you make a donation through the donation module on our website, we process your name, email address, donation amount and payment details via ClubCollect to handle the payment securely and maintain our financial records.",
          },
          {
            label: "Website visits and statistics (Google Analytics 4):",
            text: "Only if you give explicit consent via our cookie banner do we measure general visitor statistics (such as which pages are read most often) in order to improve our website.",
          },
        ],
      },
      {
        heading: "3. Special care for political opinions",
        body: "Membership of or a donation to a political party may reveal your political opinions. Under the GDPR, these are special category personal data. Democratisch Zaanstad treats this information with strict confidentiality: we use it exclusively for our own association activities and never share it with external organisations or commercial parties without your explicit consent, unless required by law.",
      },
      {
        heading: "4. Which service providers do we work with?",
        body: "We never sell your personal data. To keep our website and administration running smoothly, we work with trusted service providers (data processors) under data processing agreements:",
        bullets: [
          {
            label: "ClubCollect:",
            text: "for processing membership registrations, membership fees and donations.",
          },
          {
            label: "Google Firebase / Google Cloud (Netherlands / Europe region):",
            text: "for securely hosting our website.",
          },
          {
            label: "Sanity:",
            text: "for managing news articles, policy positions and member profiles on the website.",
          },
          {
            label: "Email service provider:",
            text: "for securely delivering messages sent through the contact form.",
          },
          {
            label: "Google Analytics (only after consent):",
            text: "for anonymised and aggregated website visitor statistics.",
          },
        ],
      },
      {
        heading: "5. How long do we keep your data?",
        body: "We do not keep personal data longer than necessary:",
        bullets: [
          {
            label: "Contact messages:",
            text: "for as long as needed to handle your question or report properly, and no longer than 1 year afterwards.",
          },
          {
            label: "Membership administration:",
            text: "for the duration of your membership and afterwards only for as long as required by law.",
          },
          {
            label: "Financial records (membership fees and donations):",
            text: "7 years under Dutch statutory tax retention rules.",
          },
          {
            label: "Analytics data (Google Analytics):",
            text: "a maximum of 14 months.",
          },
        ],
      },
      {
        heading: "6. Security",
        body: "Our website uses an encrypted connection (HTTPS/SSL) and appropriate technical measures to protect personal data against loss or unauthorised access.",
      },
      {
        heading: "7. Your rights",
        body: "Under the GDPR, you always have the right to:",
        bullets: [
          { text: "access your personal data;" },
          { text: "have inaccurate data corrected;" },
          {
            text: "have your data deleted (insofar as statutory retention obligations allow);",
          },
          {
            text: "object to processing or withdraw previously given consent.",
          },
        ],
        after:
          "Please email info@democratischzaanstad.nl (or ledenadministratie@democratischzaanstad.nl for membership matters). We will respond within 4 weeks at the latest. If we cannot resolve a concern together, you have the right to lodge a complaint with the Dutch Data Protection Authority (Autoriteit Persoonsgegevens, autoriteitpersoonsgegevens.nl).",
      },
    ],
  },
  cookiebeleid: {
    title: "Cookie Policy",
    updated: "December 2026",
    sections: [
      {
        heading: "1. What are cookies?",
        body: "Cookies are small text files stored by your browser when you visit our website. They help the website function properly or help us understand which pages visitors find most useful.",
      },
      {
        heading: "2. Strictly necessary (functional) cookies — always active",
        body: "These cookies are required for the website and forms to function safely. Under Dutch law, no consent is required for these cookies:",
        bullets: [
          {
            label: "Language and cookie preference:",
            text: "remembers whether you view the website in Dutch or English and which preference you selected in the cookie banner.",
          },
          {
            label: "ClubCollect donation module:",
            text: "when you use the donation module on the homepage, ClubCollect sets essential session cookies to ensure the form and payment step work securely.",
          },
        ],
      },
      {
        heading: "3. Analytical cookies (Google Analytics 4) — only with consent",
        body: "If you choose Accept in the cookie banner, we place analytical cookies from Google Analytics 4 (_ga and _ga_*, retained for up to 14 months). This helps us see how many visitors the website receives and which positions or news articles are read most. We do not use this data for advertising and do not share it with ad networks.",
        after:
          "If you choose Necessary only, no Google Analytics cookies are placed.",
      },
      {
        heading: "4. External links",
        body: "Our website contains links to our social media channels (such as Facebook, X, Instagram, LinkedIn and YouTube) and to the ClubCollect membership sign-up page. Once you click such a link and leave our website, the privacy and cookie policy of that third party applies.",
      },
      {
        heading: "5. Changing preferences or deleting cookies",
        body: "Once the cookie banner is active, you can change your preference at any time via the Cookie settings link at the bottom of every page. You can also delete or block cookies directly through your own browser settings.",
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

        <div className="mt-8 space-y-7 rounded-3xl bg-[#F6F3EE] p-7 sm:p-10">
          {page.sections.map((sec) => (
            <div key={sec.heading}>
              <h2 className="text-xl font-bold text-[#174734]">{sec.heading}</h2>
              <p className="mt-2 text-base leading-relaxed text-[#1A2420]">
                {sec.body}
              </p>
              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-[#1A2420]">
                  {sec.bullets.map((bullet, idx) => (
                    <li key={idx}>
                      {bullet.label && (
                        <strong className="font-semibold text-[#174734]">
                          {bullet.label}{" "}
                        </strong>
                      )}
                      <span>{bullet.text}</span>
                    </li>
                  ))}
                </ul>
              )}
              {sec.after && (
                <p className="mt-3 text-base leading-relaxed text-[#1A2420]">
                  {sec.after}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
