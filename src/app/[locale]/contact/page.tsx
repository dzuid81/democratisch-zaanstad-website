import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { FallbackNotice } from "@/components/FallbackNotice";
import { FaqAccordion } from "@/components/FaqAccordion";
import {
  getAlternateLanguages,
  isLocale,
  localizePath,
  type Locale,
} from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { getFaqItems, getSiteInstellingen } from "@/sanity/lib/fetch";

export const dynamic = "force-dynamic";

interface ContactPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    status?: string;
    fout?: string;
    naam?: string;
    aan?: string;
    modus?: string;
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
    title: m.contactPage.metaTitle,
    description: m.contactPage.metaDescription,
    alternates: {
      canonical: localizePath("/contact", locale),
      ...getAlternateLanguages("/contact"),
    },
  };
}

export default async function ContactPage({
  params,
  searchParams,
}: ContactPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const m = getMessages(locale);
  const [settings, faqItems, sp] = await Promise.all([
    getSiteInstellingen(locale),
    getFaqItems(locale),
    searchParams,
  ]);

  const faqHasFallback =
    locale === "en" && faqItems.some((item) => item.isFallbackToDutch);

  return (
    <div className="pt-[82px] sm:pt-[104px]">
      {/* Bovenste sectie: Contactformulier + gegevens */}
      <section aria-labelledby="contact-kop" className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Linkerkolom: intro & directe gegevens */}
            <div className="lg:col-span-5">
              <span className="inline-block rounded-full bg-[#174734]/10 px-3.5 py-1.5 text-xs font-bold tracking-wider text-[#174734] uppercase">
                {m.contactPage.eyebrow}
              </span>
              <h1
                id="contact-kop"
                className="mt-4 text-4xl font-extrabold tracking-tight text-[#174734] sm:text-5xl"
              >
                {m.contactPage.heading}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#55615C] sm:text-lg">
                {m.contactPage.intro}
              </p>

              <div className="mt-8 space-y-4 rounded-3xl bg-[#F6F3EE] p-6 sm:p-7">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#174734] text-white">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold tracking-wider text-[#55615C] uppercase">
                      {m.contactPage.emailLabel}
                    </p>
                    <a
                      href={`mailto:${settings.email}`}
                      className="mt-0.5 block text-base font-bold text-[#174734] hover:text-[#FE5000]"
                    >
                      {settings.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#174734] text-white">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold tracking-wider text-[#55615C] uppercase">
                      {m.contactPage.addressLabel}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#1A2420]">
                      {settings.postbus}
                    </p>
                    <p className="text-sm text-[#55615C]">{settings.adres}</p>
                  </div>
                </div>

                {settings.socials.toonWhatsApp && (
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#174734] text-white">
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold tracking-wider text-[#55615C] uppercase">
                        {m.contactPage.whatsappLabel}
                      </p>
                      <a
                        href={settings.socials.whatsappNummer || "https://wa.me/31612345678"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 block text-sm font-bold text-[#174734] underline decoration-[#FE5000] underline-offset-4 hover:text-[#FE5000]"
                      >
                        {m.contactPage.whatsappCta}
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Rechterkolom: Contactformulier */}
            <div className="lg:col-span-7">
              <ContactForm
                status={sp.status}
                fout={sp.fout}
                naam={sp.naam}
                aan={sp.aan}
                modus={sp.modus}
                locale={locale}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Onderste sectie: Veel gestelde vragen (FAQ-accordeon) */}
      <section
        id="faq"
        aria-labelledby="faq-kop"
        className="bg-[#F6F3EE] py-16 sm:py-22"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2
              id="faq-kop"
              className="text-3xl font-extrabold tracking-tight text-[#174734] sm:text-4xl"
            >
              {m.contactPage.faqHeading}
            </h2>
            <p className="mt-3 text-base text-[#55615C]">
              {m.contactPage.faqIntro}
            </p>
          </div>

          {faqHasFallback && <FallbackNotice className="mt-8" />}

          <div className="mt-8">
            <FaqAccordion items={faqItems} />
          </div>
        </div>
      </section>
    </div>
  );
}
