"use client";

import React from "react";

export type SiteLanguage = "nl" | "en";

interface LanguageToggleProps {
  value: SiteLanguage;
  onChange: (lang: SiteLanguage) => void;
  className?: string;
  ariaLabel?: string;
  nlLabel?: string;
  enLabel?: string;
}

function FlagNL({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`rounded-full ${className}`}
    >
      <defs>
        <clipPath id="dz-flag-nl">
          <circle cx="12" cy="12" r="12" />
        </clipPath>
      </defs>
      <g clipPath="url(#dz-flag-nl)">
        <rect width="24" height="8" y="0" fill="#AE1C28" />
        <rect width="24" height="8" y="8" fill="#FFFFFF" />
        <rect width="24" height="8" y="16" fill="#21468B" />
      </g>
      <circle
        cx="12"
        cy="12"
        r="11.5"
        fill="none"
        stroke="rgba(23, 71, 52, 0.14)"
        strokeWidth="1"
      />
    </svg>
  );
}

function FlagUK({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`rounded-full ${className}`}
    >
      <defs>
        <clipPath id="dz-flag-uk">
          <circle cx="12" cy="12" r="12" />
        </clipPath>
      </defs>
      <g clipPath="url(#dz-flag-uk)">
        <rect width="24" height="24" fill="#012169" />
        <path
          d="M0 0L24 24M24 0L0 24"
          stroke="#FFFFFF"
          strokeWidth="4.5"
        />
        <path
          d="M0 0L24 24M24 0L0 24"
          stroke="#C8102E"
          strokeWidth="2.2"
        />
        <path
          d="M12 0V24M0 12H24"
          stroke="#FFFFFF"
          strokeWidth="6.5"
        />
        <path
          d="M12 0V24M0 12H24"
          stroke="#C8102E"
          strokeWidth="3.6"
        />
      </g>
      <circle
        cx="12"
        cy="12"
        r="11.5"
        fill="none"
        stroke="rgba(23, 71, 52, 0.14)"
        strokeWidth="1"
      />
    </svg>
  );
}

/**
 * Slanke, op wit geblende taalschakelaar (NL / EN) met ronde vlaggen.
 * Schakelt 1-op-1 tussen de Nederlandse root-URL en de /en/-variant.
 */
export function LanguageToggle({
  value,
  onChange,
  className = "",
  ariaLabel = "Taalkeuze",
  nlLabel = "Nederlands",
  enLabel = "English",
}: LanguageToggleProps) {
  const isEn = value === "en";

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={`relative inline-flex h-9 w-[70px] shrink-0 items-center gap-[6px] rounded-full border border-[#E4DED5] bg-[#F4F7F5] p-[3px] transition-colors hover:border-[#CFC7BB] lg:h-10 lg:w-[78px] ${className}`}
    >
      {/* Schuivende witte knop achter de actieve vlag */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-[3px] left-[3px] h-7 w-7 rounded-full bg-white shadow-[0_1px_4px_rgba(23,71,52,0.18),0_0_0_1px_rgba(23,71,52,0.06)] transition-transform duration-200 ease-out lg:h-8 lg:w-8 ${
          isEn ? "translate-x-[34px] lg:translate-x-[38px]" : "translate-x-0"
        }`}
      />

      <button
        type="button"
        onClick={() => onChange("nl")}
        aria-label={nlLabel}
        aria-pressed={!isEn}
        title={nlLabel}
        className="group/btn relative z-10 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE5000] lg:h-8 lg:w-8"
      >
        <FlagNL
          className={`h-5 w-5 transition-opacity duration-200 lg:h-[22px] lg:w-[22px] ${
            !isEn
              ? "opacity-100"
              : "opacity-55 group-hover/btn:opacity-90"
          }`}
        />
      </button>

      <button
        type="button"
        onClick={() => onChange("en")}
        aria-label={enLabel}
        aria-pressed={isEn}
        title={enLabel}
        className="group/btn relative z-10 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE5000] lg:h-8 lg:w-8"
      >
        <FlagUK
          className={`h-5 w-5 transition-opacity duration-200 lg:h-[22px] lg:w-[22px] ${
            isEn
              ? "opacity-100"
              : "opacity-55 group-hover/btn:opacity-90"
          }`}
        />
      </button>
    </div>
  );
}
