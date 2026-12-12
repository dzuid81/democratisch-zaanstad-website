import React from "react";
import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import type { SiteInstellingen } from "@/types/content";
import { localizePath, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { CookieSettingsButton } from "./CookieBanner";

interface FooterProps {
  settings: SiteInstellingen;
  locale: Locale;
}

export function Footer({ settings, locale }: FooterProps) {
  const m = getMessages(locale);
  const followPrefix =
    locale === "en"
      ? "Follow Democratisch Zaanstad on"
      : "Volg Democratisch Zaanstad op";

  const navLinks = [
    { label: m.nav.home, href: "/" },
    { label: m.nav.standpunten, href: "/standpunten" },
    { label: m.nav.nieuws, href: "/nieuws" },
    { label: m.nav.onzeMensen, href: "/onze-mensen" },
    { label: m.nav.contact, href: "/contact" },
    { label: m.nav.wordLid, href: "/word-lid" },
    { label: m.nav.cmsBeheer, href: "/studio" },
  ];

  const legalLinks = [
    { label: m.footer.legal.statuten, href: "/juridisch/statuten" },
    { label: m.footer.legal.hhr, href: "/juridisch/hhr" },
    { label: m.footer.legal.disclaimer, href: "/juridisch/disclaimer" },
    { label: m.footer.legal.privacyPolicy, href: "/juridisch/privacy-policy" },
    { label: m.footer.legal.cookiebeleid, href: "/juridisch/cookiebeleid" },
  ];

  return (
    <footer className="bg-[#2B2B2B] text-white" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        {m.footer.srHeading}
      </h2>

      <div className="mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-8">
        {/* Bovenste merkregel + social media iconen */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 sm:flex-row sm:items-center">
          <p className="font-display text-2xl leading-snug tracking-tight sm:text-3xl">
            <span className="block font-extrabold text-white sm:inline">
              {settings.partijnaam}
            </span>{" "}
            <span className="block font-extralight text-white/80 sm:inline">
              {settings.slogan}
            </span>
          </p>

          <div className="flex items-center gap-2.5" aria-label={m.footer.socialAria}>
            <a
              href={settings.socials.x || "https://x.com/DZaanstad"}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${followPrefix} X`}
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-[#FE5000]"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a
              href={settings.socials.facebook || "https://www.facebook.com/DemZaanstad/"}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${followPrefix} Facebook`}
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-[#FE5000]"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22 12.07C22 6.48 17.52 2 11.93 2 6.35 2 1.87 6.48 1.87 12.07c0 5.02 3.66 9.18 8.44 9.93v-7.03H7.77v-2.9h2.54V9.85c0-2.51 1.5-3.9 3.79-3.9 1.1 0 2.24.2 2.24.2v2.47h-1.26c-1.25 0-1.64.77-1.64 1.56v1.89h2.79l-.45 2.9h-2.34V22c4.78-.75 8.44-4.91 8.44-9.93z" />
              </svg>
            </a>
            <a
              href={settings.socials.instagram || "https://www.instagram.com/democratischzaanstad/"}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${followPrefix} Instagram`}
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-[#FE5000]"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
              </svg>
            </a>
            <a
              href={settings.socials.linkedin || "https://nl.linkedin.com/company/democratisch-zaanstad"}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${followPrefix} LinkedIn`}
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-[#FE5000]"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>
            <a
              href={settings.socials.youtube || "https://www.youtube.com/@democratischzaanstad6564"}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${followPrefix} YouTube`}
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-[#FE5000]"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
          </div>
        </div>

        {/* 3 kolommen */}
        <div className="grid grid-cols-1 gap-10 py-12 md:grid-cols-3">
          {/* Kolom 1: Navigatielinks */}
          <div>
            <h3 className="text-sm font-bold tracking-wider text-white/60 uppercase">
              {m.footer.navHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={localizePath(link.href, locale)}
                    className="inline-flex items-center text-white/85 transition hover:text-[#FE5000]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom 2: Word ook gewoon lid! */}
          <div>
            <h3 className="text-xl font-bold text-white">{m.footer.joinHeading}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-white/80">
              {m.footer.joinText}
            </p>
            <div className="mt-6">
              <Link
                href={localizePath("/word-lid", locale)}
                className="inline-flex items-center justify-center rounded-lg border border-white/30 bg-white/5 px-6 py-3 text-sm font-bold text-white transition hover:border-[#FE5000] hover:bg-[#FE5000]"
              >
                {m.footer.joinCta}
              </Link>
            </div>
          </div>

          {/* Kolom 3: Contact */}
          <div>
            <h3 className="text-xl font-bold text-white">{m.footer.contactHeading}</h3>
            <ul className="mt-3 space-y-2.5 text-[15px] text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FE5000]" aria-hidden="true" />
                <span>
                  {settings.postbus}
                  <br />
                  <span className="text-sm text-white/65">{settings.adres}</span>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#FE5000]" aria-hidden="true" />
                <a
                  href={`mailto:${settings.email}`}
                  className="transition hover:text-[#FE5000]"
                >
                  {settings.email}
                </a>
              </li>
            </ul>
            <div className="mt-6">
              <Link
                href={localizePath("/contact", locale)}
                className="inline-flex items-center justify-center rounded-lg border border-white/30 bg-white/5 px-6 py-3 text-sm font-bold text-white transition hover:border-[#FE5000] hover:bg-[#FE5000]"
              >
                {m.footer.contactCta}
              </Link>
            </div>
          </div>
        </div>

        {/* Onderste balk: Copyright + juridische links */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {settings.partijnaam}. {m.footer.rights}
          </p>
          <nav aria-label={m.footer.legalNavAria} className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={localizePath(link.href, locale)}
                className="transition hover:text-white"
              >
                {link.label}
              </Link>
            ))}
            <CookieSettingsButton label={m.footer.cookieSettings} />
          </nav>
        </div>
      </div>
    </footer>
  );
}
