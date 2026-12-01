import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Mail } from "lucide-react";
import { getRoleBadgeStyle } from "@/lib/format";
import { getLeden } from "@/sanity/lib/fetch";
import type { Lid } from "@/types/content";

export const metadata: Metadata = {
  title: "Onze mensen",
  description:
    "Maak kennis met de fractie en het bestuur van Democratisch Zaanstad.",
};

const FRACTIE_ROLLEN = new Set([
  "Lijsttrekker",
  "Fractievoorzitter",
  "Raadslid",
  "Duoraadslid",
  "Fractiemedewerker",
  "Steunfractielid",
  "Wethouderskandidaat",
]);

function MemberCard({
  lid,
  surface = "white",
  prioritizeRole,
  deprioritizeRole,
}: {
  lid: Lid;
  surface?: "white" | "beige";
  prioritizeRole?: string;
  deprioritizeRole?: string;
}) {
  const orderedLabels = prioritizeRole
    ? [...lid.functielabels].sort((a, b) =>
        a === prioritizeRole ? -1 : b === prioritizeRole ? 1 : 0
      )
    : deprioritizeRole
      ? [...lid.functielabels].sort((a, b) =>
          a === deprioritizeRole ? 1 : b === deprioritizeRole ? -1 : 0
        )
      : lid.functielabels;

  return (
    <article
      className={`group flex w-full flex-col overflow-hidden rounded-2xl shadow-xs ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md ${
        surface === "beige" ? "bg-[#F6F3EE]" : "bg-white"
      }`}
    >
      <Link
        href={`/onze-mensen/${lid.slug}`}
        className="relative aspect-[3/4] w-full overflow-hidden bg-gradient-to-b from-[#EDE8E0] to-[#DFD8CC]"
      >
        <Image
          src={lid.portretfoto}
          alt={`Portretfoto van ${lid.naam}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
          className="object-cover object-bottom transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute top-3 right-3 left-3 flex flex-wrap gap-1.5">
          {orderedLabels.map((label) => (
            <span
              key={label}
              className={`rounded-md px-2.5 py-1 text-[11px] font-bold tracking-wide shadow-sm ${getRoleBadgeStyle(
                label
              )}`}
            >
              {label}
            </span>
          ))}
        </div>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <Link href={`/onze-mensen/${lid.slug}`}>
            <h3 className="text-lg font-extrabold text-[#1A2420] transition-colors group-hover:text-[#FE5000]">
              {lid.naam}
            </h3>
          </Link>
          <p className="mt-1.5 text-sm leading-snug text-[#55615C]">
            {lid.portefeuille}
          </p>
        </div>

        <div className="mt-4 flex flex-col gap-2 border-t border-black/5 pt-3.5">
          <a
            href={`mailto:${lid.email}`}
            className="inline-flex items-center gap-1.5 truncate text-xs font-semibold text-[#174734] transition hover:text-[#FE5000]"
          >
            <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{lid.email}</span>
          </a>
          <Link
            href={`/onze-mensen/${lid.slug}`}
            className="text-xs font-bold text-[#FE5000] hover:underline"
          >
            Lees persoonlijk verhaal →
          </Link>
        </div>
      </div>
    </article>
  );
}

export default async function OnzeMensenPage() {
  const leden = await getLeden();

  const fractieLeden = leden.filter((lid) =>
    lid.functielabels.some((role) => FRACTIE_ROLLEN.has(role))
  );

  const bestuurLeden = leden
    .filter((lid) => lid.functielabels.includes("Bestuur"))
    .sort((a, b) => a.volgorde - b.volgorde);

  return (
    <div className="pt-[82px] sm:pt-[104px]">
      {/* Bovenste gecentreerde introductie */}
      <section aria-labelledby="mensen-intro-kop" className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-[#174734]/10 px-3.5 py-1.5 text-xs font-bold tracking-wider text-[#174734] uppercase">
            Fractie &amp; Bestuur
          </span>
          <h1
            id="mensen-intro-kop"
            className="mt-4 text-4xl font-extrabold tracking-tight text-[#174734] sm:text-5xl"
          >
            Mogen we ons even voorstellen?
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#55615C] sm:text-lg">
            Achter Democratisch Zaanstad staat een betrokken team van Zaankanters met
            ervaring uit de zorg, het onderwijs, het bedrijfsleven en het verenigingsleven.
            Samen brengen wij gewoon gezond verstand in het stadhuis.
          </p>

          {/* Twee identieke knoppen naast elkaar: primair groen (#174734) omlijnd, bij hover secundair oranje (#FE5000) */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/word-lid"
              className="inline-flex min-w-[160px] items-center justify-center rounded-xl border-2 border-[#174734] bg-white px-7 py-3.5 text-base font-bold text-[#174734] transition hover:border-[#FE5000] hover:bg-[#FE5000] hover:text-white"
            >
              Word lid
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-w-[160px] items-center justify-center rounded-xl border-2 border-[#174734] bg-white px-7 py-3.5 text-base font-bold text-[#174734] transition hover:border-[#FE5000] hover:bg-[#FE5000] hover:text-white"
            >
              Contact
            </Link>
          </div>
        </div>
      </section>

      {/* Sectie 1: Onze Fractie */}
      <section
        aria-labelledby="onze-fractie-kop"
        className="border-y border-black/5 bg-[#F6F3EE] py-14 sm:py-18"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2
            id="onze-fractie-kop"
            className="text-3xl font-extrabold tracking-tight text-[#174734] sm:text-4xl"
          >
            Onze Fractie
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-8 text-base leading-relaxed text-[#55615C] md:grid-cols-2 lg:gap-12">
            <p>
              De fractie van Democratisch Zaanstad vertegenwoordigt onze inwoners wekelijks
              tijdens het Zaanstad Beraad en de gemeenteraadsvergaderingen. Wij bereiden elk
              dossier grondig voor door niet alleen stukken te lezen, maar vooral de wijk in
              te gaan en met direct betrokkenen te praten.
            </p>
            <p>
              Onze fractieleden brengen ieder hun eigen praktijkervaring en portefeuilles
              mee. Klik op een van de fractieleden hieronder om hun persoonlijke verhaal,
              aandachtsgebieden en contactgegevens te bekijken.
            </p>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-6">
            {fractieLeden.map((lid) => (
              <div
                key={lid._id}
                className="flex w-full sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4.5rem)/4)]"
              >
                <MemberCard lid={lid} surface="white" deprioritizeRole="Bestuur" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sectie 2: Ons Bestuur (3 personen) */}
      <section
        aria-labelledby="ons-bestuur-kop"
        className="bg-white py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2
            id="ons-bestuur-kop"
            className="text-3xl font-extrabold tracking-tight text-[#174734] sm:text-4xl"
          >
            Ons Bestuur
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-8 text-base leading-relaxed text-[#55615C] md:grid-cols-2 lg:gap-12">
            <p>
              Het bestuur van Democratisch Zaanstad vormt het organisatorische fundament van
              onze lokale vereniging. Zij zorgen voor een gezonde financiële huishouding,
              ledenvergaderingen en een sterke band met onze leden in alle dorpen en wijken.
            </p>
            <p>
              Wil je actief worden, een keer kennismaken of een idee delen met de
              vereniging? Neem gerust rechtstreeks contact op met een van onze drie
              bestuursleden hieronder.
            </p>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-6">
            {bestuurLeden.map((lid) => (
              <div
                key={lid._id}
                className="flex w-full sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4.5rem)/4)]"
              >
                <MemberCard lid={lid} surface="beige" prioritizeRole="Bestuur" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
