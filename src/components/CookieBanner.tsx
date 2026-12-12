"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { localizePath } from "@/i18n/config";
import { useLocale, useMessages } from "@/i18n/LocaleContext";

export type CookieConsentChoice = "all" | "necessary";

const STORAGE_KEY = "dz_cookie_consent";
const OPEN_EVENT = "dz-open-cookie-settings";
const UPDATED_EVENT = "dz-cookie-consent-updated";

export function CookieSettingsButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      className="cursor-pointer transition hover:text-white"
    >
      {label}
    </button>
  );
}

export function CookieBanner() {
  const locale = useLocale();
  const m = useMessages();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved !== "all" && saved !== "necessary") {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }

    const handleOpen = () => setVisible(true);
    window.addEventListener(OPEN_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_EVENT, handleOpen);
  }, []);

  const saveChoice = (choice: CookieConsentChoice) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // Negeer opslagfouten in strikte privémodus
    }
    window.dispatchEvent(
      new CustomEvent(UPDATED_EVENT, { detail: { choice } })
    );
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label={m.cookieBanner.ariaLabel}
      className="fixed inset-x-0 bottom-0 z-[150] p-4 sm:p-6"
    >
      <div className="mx-auto max-w-4xl rounded-2xl border border-[#E4DED5] bg-white p-5 shadow-[0_12px_40px_rgba(23,71,52,0.16)] sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 text-sm font-extrabold tracking-tight text-[#174734]">
              <ShieldCheck className="h-4.5 w-4.5 shrink-0 text-[#174734]" aria-hidden="true" />
              <span>{m.cookieBanner.title}</span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[#55615C]">
              {m.cookieBanner.text}{" "}
              <Link
                href={localizePath("/juridisch/cookiebeleid", locale)}
                className="font-semibold text-[#174734] underline underline-offset-2 transition hover:text-[#FE5000]"
              >
                {m.cookieBanner.policyLink}
              </Link>
              .
            </p>
          </div>

          <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => saveChoice("necessary")}
              className="inline-flex cursor-pointer items-center justify-center rounded-xl border-2 border-[#174734] bg-white px-5 py-2.5 text-sm font-bold text-[#174734] transition hover:bg-[#F6F3EE] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#FE5000]"
            >
              {m.cookieBanner.necessaryBtn}
            </button>
            <button
              type="button"
              onClick={() => saveChoice("all")}
              className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-[#174734] px-5 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-[#0F3325] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#FE5000]"
            >
              {m.cookieBanner.acceptBtn}
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
