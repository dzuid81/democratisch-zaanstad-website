import React from "react";
import { Hero } from "@/components/Hero";
import { MemberCarousel } from "@/components/MemberCarousel";
import { NewsCarousel } from "@/components/NewsCarousel";
import { PrioritiesGrid } from "@/components/PrioritiesGrid";
import { SocialWhatsAppSection } from "@/components/SocialWhatsAppSection";
import {
  getLeden,
  getNieuwsberichten,
  getSiteInstellingen,
  getStandpunten,
} from "@/sanity/lib/fetch";

export default async function HomePage() {
  const [settings, nieuws, standpunten, leden] = await Promise.all([
    getSiteInstellingen(),
    getNieuwsberichten(),
    getStandpunten(),
    getLeden(),
  ]);

  return (
    <div className="pt-[82px] sm:pt-[104px]">
      <Hero settings={settings} />
      <NewsCarousel items={nieuws} />
      <PrioritiesGrid standpunten={standpunten} />
      <MemberCarousel leden={leden} />
      <SocialWhatsAppSection settings={settings} />
    </div>
  );
}
