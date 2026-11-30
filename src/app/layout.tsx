import type { Metadata } from "next";
import { Google_Sans, Google_Sans_Flex } from "next/font/google";
import { getMetadataBase } from "@/lib/siteUrl";
import "./globals.css";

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

export const metadata: Metadata = {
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
    default: "Democratisch Zaanstad — Gewoon Gezond Verstand",
    template: "%s | Democratisch Zaanstad",
  },
  description:
    "Officiële website van Democratisch Zaanstad. Gewoon Gezond Verstand voor alle dorpen en wijken in Zaanstad. Bekijk onze standpunten, nieuws en fractieleden.",
  openGraph: {
    title: "Democratisch Zaanstad — Gewoon Gezond Verstand",
    description:
      "Onafhankelijke lokale politieke partij voor heel Zaanstad. Bekijk onze standpunten, actueel nieuws en maak kennis met ons team.",
    siteName: "Democratisch Zaanstad",
    locale: "nl_NL",
    type: "website",
    images: [
      {
        url: "/images/hero-zaanstad.jpg",
        alt: "Democratisch Zaanstad — Gewoon Gezond Verstand",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Democratisch Zaanstad — Gewoon Gezond Verstand",
    description:
      "Onafhankelijke lokale politieke partij voor heel Zaanstad. Bekijk onze standpunten, actueel nieuws en maak kennis met ons team.",
    images: ["/images/hero-zaanstad.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="nl"
      data-scroll-behavior="smooth"
      className={`${googleSans.variable} ${googleSansFlex.variable}`}
    >
      <body className="min-h-screen bg-white text-[#1A2420] antialiased">
        {children}
      </body>
    </html>
  );
}
