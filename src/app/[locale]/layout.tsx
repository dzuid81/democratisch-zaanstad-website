import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Google_Sans, Google_Sans_Flex } from "next/font/google";
import { CookieBanner } from "@/components/CookieBanner";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import {
  getAlternateLanguages,
  isLocale,
  LOCALES,
  localizePath,
  type Locale,
} from "@/i18n/config";
import { LocaleProvider } from "@/i18n/LocaleContext";
import { getMessages } from "@/i18n/messages";
import { getMetadataBase } from "@/lib/siteUrl";
import {
  getRecentNieuwsberichten,
  getSiteInstellingen,
  getStandpunten,
} from "@/sanity/lib/fetch";
import "../globals.css";

const googleSans = Google_Sans({
  subsets: ["latin"],
  variable: "--font-google-sans",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const googleSansFlex = Google_Sans_Flex({
  subsets: ["latin"],
  variable: "--font-google-sans-flex",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const disallowIndexing = process.env.DISALLOW_INDEXING === "true";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "nl";
  const m = getMessages(locale);

  return {
    metadataBase: getMetadataBase(),
    ...(disallowIndexing
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
    title: {
      default: m.meta.defaultTitle,
      template: "%s | Democratisch Zaanstad",
    },
    description: m.meta.description,
    alternates: {
      canonical: localizePath("/", locale),
      ...getAlternateLanguages("/"),
    },
    openGraph: {
      title: m.meta.defaultTitle,
      description: m.meta.ogDescription,
      siteName: "Democratisch Zaanstad",
      locale: locale === "en" ? "en_GB" : "nl_NL",
      alternateLocale: locale === "en" ? ["nl_NL"] : ["en_GB"],
      type: "website",
      images: [
        {
          url: "/images/hero-zaanstad.jpg",
          alt: m.meta.defaultTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: m.meta.defaultTitle,
      description: m.meta.ogDescription,
      images: ["/images/hero-zaanstad.jpg"],
    },
  };
}

export default async function LocaleRootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) {
    notFound();
  }
  const locale: Locale = rawLocale;
  const m = getMessages(locale);

  const [settings, nieuws, standpunten] = await Promise.all([
    getSiteInstellingen(locale),
    getRecentNieuwsberichten(locale, 3),
    getStandpunten(locale),
  ]);

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${googleSans.variable} ${googleSansFlex.variable}`}
    >
      <body className="min-h-screen bg-white text-[#1A2420] antialiased">
        <LocaleProvider locale={locale}>
          <div className="flex min-h-screen flex-col">
            {/* WCAG 2.1 AA Skip-to-content link */}
            <a
              href="#hoofdinhoud"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-lg focus:bg-[#174734] focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white focus:shadow-lg"
            >
              {m.meta.skipToContent}
            </a>

            <Header
              nieuws={nieuws.slice(0, 3)}
              standpunten={standpunten.slice(0, 4)}
              leden={[]}
            />
            <main id="hoofdinhoud" className="flex-1">
              {children}
            </main>
            <Footer settings={settings} locale={locale} />
          </div>
          <CookieBanner />
        </LocaleProvider>
      </body>
    </html>
  );
}
