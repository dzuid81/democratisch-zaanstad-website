"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import type { Lid, Nieuwsbericht, Standpunt } from "@/types/content";
import { Logo } from "./Logo";
import { LanguageToggle, type SiteLanguage } from "./LanguageToggle";
import { SearchOverlay } from "./SearchOverlay";

interface HeaderProps {
  nieuws: Nieuwsbericht[];
  standpunten: Standpunt[];
  leden: Lid[];
}

const NAV_ITEMS = [
  { label: "Nieuws", href: "/nieuws" },
  { label: "Standpunten", href: "/standpunten" },
  { label: "Onze mensen", href: "/onze-mensen" },
  { label: "Contact", href: "/contact" },
];

const SCROLL_DISTANCE = 140; // px scroll waarover het logo volledig in de balk schuift
const MIN_SCALE = 0.54; // 134px -> ~72px desktop, 104px -> ~56px mobiel

export function Header({ nieuws, standpunten, leden }: HeaderProps) {
  const pathname = usePathname();

  const [isScrolled, setIsScrolled] = useState(false);
  const [openMenuPath, setOpenMenuPath] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [language, setLanguage] = useState<SiteLanguage>("nl");

  const closeSearch = useCallback(() => setSearchOpen(false), []);

  const logoWrapperRef = useRef<HTMLDivElement>(null);
  const lastScrolledRef = useRef(false);

  useEffect(() => {
    let rafId = 0;
    let initSyncRafId = 0;
    let currentProgress = 0;
    let targetProgress = 0;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const getScrollTop = (eventTarget?: EventTarget | null): number => {
      const isRootTarget =
        eventTarget === document.scrollingElement ||
        eventTarget === document.documentElement ||
        eventTarget === document.body;

      const targetTop =
        isRootTarget && eventTarget && "scrollTop" in eventTarget
          ? Number((eventTarget as HTMLElement).scrollTop) || 0
          : 0;

      return Math.max(
        window.scrollY || 0,
        window.pageYOffset || 0,
        document.scrollingElement?.scrollTop || 0,
        document.documentElement?.scrollTop || 0,
        document.body?.scrollTop || 0,
        targetTop
      );
    };

    const applyTransform = (p: number) => {
      const el = logoWrapperRef.current;
      if (!el) return;
      const overhangY = window.innerWidth >= 640 ? 19 : 15;
      const y = overhangY * (1 - p);
      const scale = 1 - (1 - MIN_SCALE) * p;
      el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;

      const nextScrolled = p > 0.35;
      if (nextScrolled !== lastScrolledRef.current) {
        lastScrolledRef.current = nextScrolled;
        setIsScrolled(nextScrolled);
      }
    };

    const tick = () => {
      rafId = 0;
      const diff = targetProgress - currentProgress;
      if (prefersReduced || Math.abs(diff) < 0.002) {
        currentProgress = targetProgress;
        applyTransform(currentProgress);
        return;
      }
      currentProgress += diff * 0.18;
      applyTransform(currentProgress);
      rafId = window.requestAnimationFrame(tick);
    };

    const syncImmediate = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      const y = getScrollTop();
      currentProgress = Math.max(0, Math.min(1, y / SCROLL_DISTANCE));
      targetProgress = currentProgress;
      applyTransform(currentProgress);
    };

    const handleScroll = (e?: Event) => {
      // Negeer scroll-events vanuit interne elementen zoals de zoekmodal
      if (
        e?.target &&
        e.target !== window &&
        e.target !== document &&
        e.target !== document.scrollingElement &&
        e.target !== document.documentElement &&
        e.target !== document.body
      ) {
        return;
      }
      const y = getScrollTop(e?.target);
      targetProgress = Math.max(0, Math.min(1, y / SCROLL_DISTANCE));
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleResize = () => {
      applyTransform(currentProgress);
    };

    // Initiële synchronisatie bij laden en direct na afronden van Next.js scroll-reset bij routewissel
    syncImmediate();
    initSyncRafId = window.requestAnimationFrame(syncImmediate);

    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("scroll", handleScroll, {
      passive: true,
      capture: true,
    });
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (initSyncRafId) window.cancelAnimationFrame(initSyncRafId);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("scroll", handleScroll, true);
      window.removeEventListener("resize", handleResize);
    };
  }, [pathname]);

  const mobileMenuOpen = openMenuPath === pathname;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-[82px] border-b border-black/8 bg-white transition-shadow duration-300 ease-out sm:h-[104px] ${
          isScrolled
            ? "shadow-[0_6px_26px_rgba(23,71,52,0.10)]"
            : "shadow-[0_2px_12px_rgba(0,0,0,0.04)]"
        }`}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Logo links: balkhoogte blijft stabiel; alleen het logo krimpt en schuift realtime vloeiend de menubalk in tijdens het scrollen */}
          <Link
            href="/"
            aria-label="Democratisch Zaanstad — Ga naar de homepage"
            className="relative flex h-full shrink-0 items-center focus-visible:rounded-xl"
          >
            <div ref={logoWrapperRef} className="dz-scroll-logo relative z-10">
              <Logo compact={isScrolled} />
            </div>
          </Link>

          {/* Tablet, preview & desktop (>= 640px): alle menu-onderdelen direct naast elkaar op 1 rij */}
          <nav
            aria-label="Hoofdnavigatie"
            className="hidden items-center gap-0.5 sm:flex md:gap-1.5 lg:gap-2"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative rounded-lg px-2 py-2 text-sm font-semibold whitespace-nowrap transition-colors md:px-3 lg:px-3.5 lg:text-[15px] ${
                    isActive
                      ? "text-[#174734]"
                      : "text-black hover:bg-[#174734]/5 hover:text-[#174734]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-[#FE5000] md:inset-x-3"
                    />
                  )}
                </Link>
              );
            })}

            {/* Word lid: primair groen (#174734), bij hover secundair oranje (#FE5000) */}
            <Link
              href="/word-lid"
              className="ml-1 inline-flex items-center justify-center rounded-lg bg-[#174734] px-3.5 py-2 text-sm font-bold whitespace-nowrap text-white shadow-sm transition-colors duration-200 hover:bg-[#FE5000] hover:shadow-md active:scale-[0.99] md:px-4 lg:ml-2 lg:px-5 lg:py-2.5 lg:text-[15px]"
            >
              Word lid
            </Link>

            <Link
              href="/zoeken"
              onClick={(e) => {
                e.preventDefault();
                setSearchOpen((prev) => !prev);
              }}
              aria-expanded={searchOpen}
              aria-label="Open zoekfunctie"
              className={`ml-0.5 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-colors lg:ml-1 lg:h-10 lg:w-10 ${
                searchOpen || pathname === "/zoeken"
                  ? "bg-[#174734] text-white"
                  : "text-black hover:bg-[#174734]/5 hover:text-[#174734]"
              }`}
            >
              {searchOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Search className="h-5 w-5" aria-hidden="true" />
              )}
            </Link>

            <LanguageToggle
              value={language}
              onChange={setLanguage}
              className="ml-1 lg:ml-1.5"
            />
          </nav>

          {/* Alleen smalle smartphones (< 640px): Word lid + zoeken + compact menu-icoon op 1 rij */}
          <div className="flex shrink-0 items-center gap-1.5 sm:hidden">
            <Link
              href="/word-lid"
              className="inline-flex items-center justify-center rounded-lg bg-[#174734] px-3 py-1.5 text-xs font-bold whitespace-nowrap text-white shadow-sm transition-colors hover:bg-[#FE5000]"
            >
              Word lid
            </Link>
            <Link
              href="/zoeken"
              onClick={(e) => {
                e.preventDefault();
                setSearchOpen((prev) => !prev);
              }}
              aria-expanded={searchOpen}
              aria-label="Open zoekfunctie"
              className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg transition-colors ${
                searchOpen || pathname === "/zoeken"
                  ? "bg-[#174734] text-white"
                  : "text-black hover:bg-[#174734]/5 hover:text-[#174734]"
              }`}
            >
              {searchOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Search className="h-4 w-4" aria-hidden="true" />
              )}
            </Link>
            <button
              type="button"
              onClick={() =>
                setOpenMenuPath((prev) => (prev === pathname ? null : pathname))
              }
              aria-expanded={mobileMenuOpen}
              aria-controls="mobiel-menu"
              aria-label={mobileMenuOpen ? "Sluit menu" : "Open menu"}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-black transition-colors hover:bg-[#174734]/5 hover:text-[#174734]"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Uitklapbare zoekbalk direct onder de menubalk */}
        <SearchOverlay
          open={searchOpen}
          onClose={closeSearch}
          nieuws={nieuws}
          standpunten={standpunten}
          leden={leden}
        />

        {/* Uitklapmenu alleen op smalle smartphones (< 640px) */}
        {mobileMenuOpen && (
          <nav
            id="mobiel-menu"
            aria-label="Mobiele navigatie"
            className="border-t border-black/10 bg-white shadow-lg sm:hidden"
          >
            <div className="mx-auto max-w-7xl space-y-1 px-4 py-3">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenMenuPath(null)}
                    aria-current={isActive ? "page" : undefined}
                    className={`block rounded-xl px-4 py-3 text-center text-base font-semibold transition-colors ${
                      isActive
                        ? "bg-[#174734]/8 text-[#174734]"
                        : "text-black hover:bg-[#174734]/5 hover:text-[#174734]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="mt-2 flex items-center justify-center border-t border-black/10 pt-3 pb-1">
                <LanguageToggle value={language} onChange={setLanguage} />
              </div>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
