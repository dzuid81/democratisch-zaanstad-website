import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { ArrowLeft, ArrowRight, Calendar, User } from "lucide-react";
import { formatDutchDate, getCategoryColor } from "@/lib/format";
import { getNieuwsberichtBySlug, getNieuwsberichten } from "@/sanity/lib/fetch";

export const dynamicParams = true;
export const revalidate = 60;

interface PageProps {
  params: Promise<{ slug: string }>;
}

const portableTextComponents: PortableTextComponents = {
  block: {
    h2: ({ children }) => (
      <h2 className="mt-8 mb-3 text-xl leading-snug font-bold tracking-tight text-[#174734] sm:text-2xl">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-6 mb-2 text-lg leading-snug font-bold text-[#174734] sm:text-xl">
        {children}
      </h3>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-6 rounded-2xl border-l-4 border-[#FE5000] bg-[#F6F3EE] px-5 py-4 text-[#174734] italic">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="my-4 list-disc space-y-2 pl-6 marker:text-[#FE5000]">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="my-4 list-decimal space-y-2 pl-6 marker:font-bold marker:text-[#174734]">
        {children}
      </ol>
    ),
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-bold text-[#174734]">{children}</strong>
    ),
    link: ({ value, children }) => {
      const href = typeof value?.href === "string" ? value.href : "#";
      const isExternal = /^https?:\/\//i.test(href);
      return (
        <a
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="font-semibold text-[#174734] underline decoration-[#FE5000] underline-offset-4 transition hover:text-[#FE5000]"
        >
          {children}
        </a>
      );
    },
  },
  types: {
    image: ({
      value,
    }: {
      value?: { url?: string; alt?: string; bijschrift?: string };
    }) => {
      if (!value?.url) return null;
      return (
        <figure className="my-8 overflow-hidden rounded-2xl bg-[#F6F3EE] shadow-xs ring-1 ring-black/5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value.url}
            alt={value.alt || ""}
            loading="lazy"
            className="h-auto w-full object-cover"
          />
          {value.bijschrift && (
            <figcaption className="px-4 py-2.5 text-sm text-[#55615C]">
              {value.bijschrift}
            </figcaption>
          )}
        </figure>
      );
    },
  },
};

export async function generateStaticParams() {
  const nieuws = await getNieuwsberichten();
  return nieuws.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getNieuwsberichtBySlug(slug);
  if (!article) {
    return { title: "Bericht niet gevonden" };
  }
  return {
    title: article.titel,
    description: article.samenvatting,
    openGraph: {
      title: article.titel,
      description: article.samenvatting,
      type: "article",
      locale: "nl_NL",
      publishedTime: article.datum,
      authors: article.auteur ? [article.auteur] : undefined,
      images: article.afbeelding
        ? [{ url: article.afbeelding, alt: article.afbeeldingAlt }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: article.titel,
      description: article.samenvatting,
      images: article.afbeelding ? [article.afbeelding] : undefined,
    },
  };
}

export default async function NieuwsDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const [article, allNews] = await Promise.all([
    getNieuwsberichtBySlug(slug),
    getNieuwsberichten(),
  ]);

  if (!article) {
    notFound();
  }

  const related = allNews.filter((item) => item.slug !== article.slug).slice(0, 3);

  return (
    <article className="bg-white pt-[calc(82px+3rem)] pb-12 sm:pt-[calc(104px+4rem)] sm:pb-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/nieuws"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#174734] transition hover:text-[#FE5000]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Terug naar alle nieuwsberichten</span>
        </Link>

        {/* Categorie, datum en auteur */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span
            className={`rounded-lg px-3 py-1 text-xs font-bold tracking-wide ${getCategoryColor(
              article.categorie
            )}`}
          >
            {article.categorie}
          </span>
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#55615C]">
            <Calendar className="h-4 w-4 text-[#FE5000]" aria-hidden="true" />
            <time dateTime={article.datum}>{formatDutchDate(article.datum)}</time>
          </span>
          {article.auteur && (
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#55615C]">
              <User className="h-4 w-4 text-[#174734]" aria-hidden="true" />
              <span>{article.auteur}</span>
            </span>
          )}
        </div>

        <h1 className="mt-4 text-[26px] leading-[1.2] font-bold tracking-tight text-[#174734] sm:text-3xl lg:text-[34px]">
          {article.titel}
        </h1>

        <p className="mt-4 text-[17px] leading-relaxed font-medium text-[#55615C] sm:text-lg">
          {article.samenvatting}
        </p>

        {/* Uitgelichte afbeelding */}
        <div className="relative mt-8 aspect-[16/10] w-full overflow-hidden rounded-3xl bg-[#F6F3EE] shadow-md">
          <Image
            src={article.afbeelding}
            alt={article.afbeeldingAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
          />
        </div>

        {/* Rijke tekstinhoud */}
        <div className="mt-10 space-y-5 text-base leading-relaxed text-[#1A2420] sm:text-[17px] sm:leading-[1.75]">
          {article.portableInhoud && article.portableInhoud.length > 0 ? (
            <PortableText
              value={article.portableInhoud as Parameters<typeof PortableText>[0]["value"]}
              components={portableTextComponents}
            />
          ) : (
            article.inhoud.map((paragraaf, idx) => <p key={idx}>{paragraaf}</p>)
          )}
        </div>

        {/* Onderaan artikel: terug naar overzicht & contact CTA */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-8">
          <Link
            href="/nieuws"
            className="inline-flex items-center gap-2 rounded-xl bg-[#174734] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#0F3325]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Terug naar het overzicht</span>
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl border-2 border-[#FE5000] px-6 py-3 text-sm font-bold text-[#FE5000] transition hover:bg-[#FE5000] hover:text-white"
          >
            <span>Reageer op dit bericht</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Meer recent nieuws */}
      {related.length > 0 && (
        <section
          aria-labelledby="meer-nieuws-kop"
          className="mt-16 bg-[#F6F3EE] py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2
              id="meer-nieuws-kop"
              className="text-2xl font-extrabold text-[#174734]"
            >
              Meer nieuws van Democratisch Zaanstad
            </h2>
            <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item._id}
                  href={`/nieuws/${item.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-xs ring-1 ring-black/5 transition hover:shadow-md"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={item.afbeelding}
                      alt={item.afbeeldingAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 380px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <time
                      dateTime={item.datum}
                      className="text-xs font-semibold text-[#55615C]"
                    >
                      {formatDutchDate(item.datum)}
                    </time>
                    <h3 className="mt-1.5 line-clamp-2 text-base font-bold text-[#1A2420] group-hover:text-[#FE5000]">
                      {item.titel}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
