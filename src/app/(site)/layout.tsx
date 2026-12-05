import React from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import {
  getNieuwsberichten,
  getSiteInstellingen,
  getStandpunten,
} from "@/sanity/lib/fetch";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [settings, nieuws, standpunten] = await Promise.all([
    getSiteInstellingen(),
    getNieuwsberichten(),
    getStandpunten(),
  ]);

  return (
    <div className="flex min-h-screen flex-col">
      {/* WCAG 2.1 AA Skip-to-content link */}
      <a
        href="#hoofdinhoud"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-lg focus:bg-[#174734] focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white focus:shadow-lg"
      >
        Direct naar hoofdinhoud
      </a>

      <Header
        nieuws={nieuws.slice(0, 3)}
        standpunten={standpunten.slice(0, 4)}
        leden={[]}
      />
      <main id="hoofdinhoud" className="flex-1">
        {children}
      </main>
      <Footer settings={settings} />
    </div>
  );
}
