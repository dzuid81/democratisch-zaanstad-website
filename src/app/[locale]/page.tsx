import React from "react";
import { notFound } from "next/navigation";
import { DonationSection } from "@/components/DonationSection";
import { Hero } from "@/components/Hero";
import { MemberCarousel } from "@/components/MemberCarousel";
import { NewsCarousel } from "@/components/NewsCarousel";
import { PrioritiesGrid } from "@/components/PrioritiesGrid";
import { SocialWhatsAppSection } from "@/components/SocialWhatsAppSection";
import { isLocale } from "@/i18n/config";
import {
  getLeden,
  getRecentNieuwsberichten,
  getSiteInstellingen,
  getStandpunten,
} from "@/sanity/lib/fetch";

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const [settings, nieuws, standpunten, leden] = await Promise.all([
    getSiteInstellingen(locale),
    getRecentNieuwsberichten(locale, 8),
    getStandpunten(locale),
    getLeden(locale),
  ]);

  return (
    <div className="pt-[82px] sm:pt-[104px]">
      <Hero settings={settings} />
      <NewsCarousel items={nieuws} />
      <PrioritiesGrid standpunten={standpunten} />
      <MemberCarousel leden={leden} />
      <SocialWhatsAppSection settings={settings} />
      <DonationSection />
    </div>
  );
}
