"use client";

import React, { useEffect, useRef } from "react";
import { Check } from "lucide-react";
import { useLocale, useMessages } from "@/i18n/LocaleContext";

const CLUBCOLLECT_WIDGET_SCRIPT = "https://app.clubcollect.com/widgets.js";

interface ClubCollectGlobal {
  Widget?: new (element: HTMLElement) => unknown;
}

declare global {
  interface Window {
    ClubCollect?: ClubCollectGlobal;
  }
}

export function DonationSection() {
  const locale = useLocale();
  const m = useMessages();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const widgetPath = locale === "en" ? "en/dz/donaties" : "nl/dz/donaties";

    container.innerHTML = "";
    const widget = document.createElement("clubcollect-widget");
    widget.setAttribute("force-display", "true");
    widget.setAttribute("type", "form-page");
    widget.setAttribute("path", widgetPath);
    container.appendChild(widget);

    const initWidget = () => {
      if (window.ClubCollect?.Widget && !widget.dataset.id) {
        new window.ClubCollect.Widget(widget);
      }
    };

    if (window.ClubCollect?.Widget) {
      initWidget();
    } else {
      let script = document.querySelector<HTMLScriptElement>(
        `script[src="${CLUBCOLLECT_WIDGET_SCRIPT}"]`
      );
      if (!script) {
        script = document.createElement("script");
        script.src = CLUBCOLLECT_WIDGET_SCRIPT;
        script.async = true;
        document.head.appendChild(script);
      }
      script.addEventListener("load", initWidget);
      return () => {
        script?.removeEventListener("load", initWidget);
        container.innerHTML = "";
      };
    }

    return () => {
      container.innerHTML = "";
    };
  }, [locale]);

  return (
    <section
      id="doneren"
      aria-labelledby="donatie-sectie-kop"
      className="bg-[#F6F3EE] py-16 sm:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Linkerkolom: verhaal en vertrouwenspunten */}
          <div className="lg:col-span-6">
            <span className="inline-block rounded-full bg-[#174734]/10 px-3.5 py-1.5 text-xs font-bold tracking-wider text-[#174734] uppercase">
              {m.donation.eyebrow}
            </span>
            <h2
              id="donatie-sectie-kop"
              className="mt-4 text-3xl font-extrabold tracking-tight text-[#174734] sm:text-4xl"
            >
              {m.donation.heading}
            </h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-[#55615C] sm:text-lg">
              {m.donation.text.split("\n\n").map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <ul className="mt-6 space-y-3.5">
              {m.donation.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3">
                  <span
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FE5000]/12 text-[#FE5000]"
                    aria-hidden="true"
                  >
                    <Check className="h-4 w-4 stroke-[2.8]" />
                  </span>
                  <span className="text-base text-[#1A2420]">{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Rechterkolom: witte kaart met ClubCollect-donatiemodule */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[#E4DED5] bg-white p-5 shadow-sm sm:p-7">
              <div ref={containerRef} className="min-h-[560px]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
