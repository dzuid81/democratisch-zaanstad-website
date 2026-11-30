import React from "react";
import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { getFaqItems, getSiteInstellingen } from "@/sanity/lib/fetch";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Neem contact op met Democratisch Zaanstad via het contactformulier of bekijk de veelgestelde vragen.",
};

export const dynamic = "force-dynamic";

interface ContactPageProps {
  searchParams: Promise<{
    status?: string;
    fout?: string;
    naam?: string;
    aan?: string;
    modus?: string;
  }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const [settings, faqItems, params] = await Promise.all([
    getSiteInstellingen(),
    getFaqItems(),
    searchParams,
  ]);

  return (
    <div className="pt-[82px] sm:pt-[104px]">
      {/* Bovenste sectie: Contactformulier + gegevens */}
      <section aria-labelledby="contact-kop" className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Linkerkolom: intro & directe gegevens */}
            <div className="lg:col-span-5">
              <span className="inline-block rounded-full bg-[#FE5000]/10 px-3.5 py-1.5 text-xs font-bold tracking-wider text-[#FE5000] uppercase">
                Laat van je horen
              </span>
              <h1
                id="contact-kop"
                className="mt-4 text-4xl font-extrabold tracking-tight text-[#174734] sm:text-5xl"
              >
                Contact
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#55615C] sm:text-lg">
                Heb je een vraag aan onze fractie, een idee voor je dorp of wijk of wil je
                eens kennismaken met Democratisch Zaanstad? Vul het formulier in — wij
                reageren altijd persoonlijk.
              </p>

              <div className="mt-8 space-y-4 rounded-3xl bg-[#F6F3EE] p-6 sm:p-7">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#174734] text-white">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold tracking-wider text-[#55615C] uppercase">
                      E-mailadres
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
                      Post- &amp; bezoekadres
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#1A2420]">
                      {settings.postbus}
                    </p>
                    <p className="text-sm text-[#55615C]">{settings.adres}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#174734] text-white">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold tracking-wider text-[#55615C] uppercase">
                      Direct via WhatsApp
                    </p>
                    <a
                      href={settings.socials.whatsappNummer || "https://wa.me/31612345678"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block text-sm font-bold text-[#174734] underline decoration-[#FE5000] underline-offset-4 hover:text-[#FE5000]"
                    >
                      Stuur een WhatsApp-bericht
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Rechterkolom: Contactformulier */}
            <div className="lg:col-span-7">
              <ContactForm
                status={params.status}
                fout={params.fout}
                naam={params.naam}
                aan={params.aan}
                modus={params.modus}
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
              Veel gestelde vragen
            </h2>
            <p className="mt-3 text-base text-[#55615C]">
              Antwoorden op de meest gestelde vragen over onze partij, wijkspreekuren en
              lidmaatschap.
            </p>
          </div>

          <div className="mt-10">
            <FaqAccordion items={faqItems} />
          </div>
        </div>
      </section>
    </div>
  );
}
