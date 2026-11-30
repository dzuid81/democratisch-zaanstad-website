import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Award,
  Briefcase,
  ChevronRight,
  Mail,
  MapPin,
  Quote,
  ShieldCheck,
  Users,
} from "lucide-react";
import { getRoleBadgeStyle } from "@/lib/format";
import { getLeden, getLidBySlug } from "@/sanity/lib/fetch";

export const dynamicParams = true;
export const revalidate = 60;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const leden = await getLeden();
  return leden.map((lid) => ({ slug: lid.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const lid = await getLidBySlug(slug);
  if (!lid) {
    return { title: "Lid niet gevonden" };
  }
  const description = `${lid.naam} (${lid.functielabels.join(", ")}) bij Democratisch Zaanstad. Portefeuille: ${lid.portefeuille}.`;
  return {
    title: `${lid.naam} — Onze mensen`,
    description,
    openGraph: {
      title: `${lid.naam} — Democratisch Zaanstad`,
      description,
      type: "profile",
      locale: "nl_NL",
      images: lid.portretfoto
        ? [{ url: lid.portretfoto, alt: `Portret van ${lid.naam}` }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: `${lid.naam} — Democratisch Zaanstad`,
      description,
      images: lid.portretfoto ? [lid.portretfoto] : undefined,
    },
  };
}

function getRoleIcon(role: string) {
  switch (role) {
    case "Lijsttrekker":
      return Award;
    case "Fractievoorzitter":
      return ShieldCheck;
    case "Bestuur":
      return Briefcase;
    default:
      return Users;
  }
}

export default async function LidProfielPage({ params }: PageProps) {
  const { slug } = await params;
  const [lid, alleLeden] = await Promise.all([getLidBySlug(slug), getLeden()]);

  if (!lid) {
    notFound();
  }

  return (
    <div className="bg-white pt-[calc(82px+3rem)] pb-12 sm:pt-[calc(104px+4rem)] sm:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/onze-mensen"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#174734] transition hover:text-[#FE5000]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Terug naar Onze mensen</span>
        </Link>

        {/* 3-koloms profielindeling */}
        <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* LINKERKOLOM: portretfoto, functies met iconen, e-mailadres en socials */}
          <aside className="lg:col-span-4">
            <div className="overflow-hidden rounded-3xl bg-[#F6F3EE] shadow-sm ring-1 ring-black/5">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-gradient-to-b from-[#EDE8E0] to-[#DFD8CC]">
                <Image
                  src={lid.portretfoto}
                  alt={`Portretfoto van ${lid.naam}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 380px"
                  className="object-cover object-bottom"
                />
              </div>

              <div className="p-6">
                {/* Functies met iconen */}
                <h2 className="text-xs font-bold tracking-wider text-[#55615C] uppercase">
                  Functies binnen de partij
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {lid.functielabels.map((functie) => {
                    const Icon = getRoleIcon(functie);
                    return (
                      <li key={functie} className="flex items-center gap-2.5">
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${getRoleBadgeStyle(
                            functie
                          )}`}
                          aria-hidden="true"
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="text-sm font-bold text-[#1A2420]">
                          {functie}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                {lid.woonplaats && (
                  <div className="mt-4 flex items-center gap-2 text-sm text-[#55615C]">
                    <MapPin className="h-4 w-4 text-[#FE5000]" aria-hidden="true" />
                    <span>Woonachtig in {lid.woonplaats}</span>
                  </div>
                )}

                {/* E-mailadres */}
                <div className="mt-5 border-t border-black/10 pt-5">
                  <p className="text-xs font-bold tracking-wider text-[#55615C] uppercase">
                    Direct contact
                  </p>
                  <a
                    href={`mailto:${lid.email}`}
                    className="mt-2 inline-flex items-center gap-2 text-sm font-bold text-[#174734] break-all transition hover:text-[#FE5000]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#FE5000]" aria-hidden="true" />
                    <span>{lid.email}</span>
                  </a>
                </div>

                {/* Social links */}
                {lid.socials && Object.values(lid.socials).some(Boolean) && (
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-black/10 pt-5">
                    {lid.socials.linkedin && (
                      <a
                        href={lid.socials.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`LinkedIn van ${lid.naam}`}
                        className="rounded-lg bg-white px-3.5 py-2 text-xs font-bold text-[#174734] ring-1 ring-black/10 transition hover:bg-[#174734] hover:text-white"
                      >
                        LinkedIn
                      </a>
                    )}
                    {lid.socials.x && (
                      <a
                        href={lid.socials.x}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`X-profiel van ${lid.naam}`}
                        className="rounded-lg bg-white px-3.5 py-2 text-xs font-bold text-[#174734] ring-1 ring-black/10 transition hover:bg-[#174734] hover:text-white"
                      >
                        X
                      </a>
                    )}
                    {lid.socials.facebook && (
                      <a
                        href={lid.socials.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Facebook van ${lid.naam}`}
                        className="rounded-lg bg-white px-3.5 py-2 text-xs font-bold text-[#174734] ring-1 ring-black/10 transition hover:bg-[#174734] hover:text-white"
                      >
                        Facebook
                      </a>
                    )}
                    {lid.socials.instagram && (
                      <a
                        href={lid.socials.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Instagram van ${lid.naam}`}
                        className="rounded-lg bg-white px-3.5 py-2 text-xs font-bold text-[#174734] ring-1 ring-black/10 transition hover:bg-[#174734] hover:text-white"
                      >
                        Instagram
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </aside>

          {/* MIDDENKOLOM: persoonlijk verhaal */}
          <article className="lg:col-span-5">
            <span className="inline-block rounded-lg bg-[#FE5000]/10 px-3 py-1 text-xs font-bold tracking-wide text-[#FE5000] uppercase">
              Even voorstellen
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#174734] sm:text-4xl">
              {lid.naam}
            </h1>
            <p className="mt-2 text-base font-bold text-[#55615C]">
              Portefeuille: <span className="text-[#1A2420]">{lid.portefeuille}</span>
            </p>

            {lid.quote && (
              <blockquote className="mt-6 rounded-2xl border-l-4 border-[#FE5000] bg-[#F6F3EE] p-5">
                <div className="flex items-start gap-3">
                  <Quote
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#FE5000]"
                    aria-hidden="true"
                  />
                  <p className="text-base font-semibold text-[#174734] italic">
                    &ldquo;{lid.quote}&rdquo;
                  </p>
                </div>
              </blockquote>
            )}

            <div className="mt-7 space-y-5 text-base leading-relaxed text-[#1A2420]">
              {lid.biografie.map((paragraaf, idx) => (
                <p key={idx}>{paragraaf}</p>
              ))}
            </div>

            <div className="mt-9 rounded-2xl bg-[#174734] p-6 text-white">
              <h2 className="text-lg font-bold text-white">
                Een vraag aan {lid.naam.split(" ")[0]}?
              </h2>
              <p className="mt-1.5 text-sm text-white/85">
                Stuur gerust een e-mail of neem contact op via ons algemene formulier.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={`mailto:${lid.email}`}
                  className="rounded-xl bg-[#FE5000] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#D94400]"
                >
                  Stuur een e-mail
                </a>
                <Link
                  href="/contact"
                  className="rounded-xl bg-white/15 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-white/25"
                >
                  Contactformulier
                </Link>
              </div>
            </div>
          </article>

          {/* RECHTERKOLOM: klikbare lijst "Onze mensen" om direct naar andere profielen te wisselen */}
          <aside className="lg:col-span-3">
            <div className="sticky top-24 rounded-3xl bg-[#F6F3EE] p-6 ring-1 ring-black/5">
              <h2 className="text-lg font-extrabold text-[#174734]">Onze mensen</h2>
              <p className="mt-1 text-xs text-[#55615C]">
                Wissel direct naar een ander teamlid
              </p>
              <nav aria-label="Overige leden" className="mt-4">
                <ul className="space-y-1.5">
                  {alleLeden.map((ander) => {
                    const isCurrent = ander.slug === lid.slug;
                    return (
                      <li key={ander._id}>
                        <Link
                          href={`/onze-mensen/${ander.slug}`}
                          aria-current={isCurrent ? "page" : undefined}
                          className={`group flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                            isCurrent
                              ? "bg-[#174734] text-white shadow-xs"
                              : "bg-white text-[#1A2420] hover:bg-[#FE5000] hover:text-white"
                          }`}
                        >
                          <div className="flex items-center gap-2.5 truncate">
                            <div className="relative h-7 w-7 shrink-0 overflow-hidden rounded-full bg-black/10">
                              <Image
                                src={ander.portretfoto}
                                alt=""
                                fill
                                sizes="28px"
                                className="object-cover object-top"
                              />
                            </div>
                            <span className="truncate">{ander.naam}</span>
                          </div>
                          <ChevronRight
                            className={`h-4 w-4 shrink-0 ${
                              isCurrent
                                ? "text-white"
                                : "text-[#55615C] group-hover:text-white"
                            }`}
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
