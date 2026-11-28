"use client";

import React from "react";

interface LogoProps {
  compact?: boolean;
  className?: string;
}

/**
 * Officieel vrijstaand transparant logo van Democratisch Zaanstad.
 * Wordt op volledig formaat gerenderd en via GPU-scale/translate vloeiend verkleind tijdens het scrollen.
 */
export function Logo({ compact = false, className = "" }: LogoProps) {
  return (
    <div
      className={`relative flex h-[104px] w-[118px] shrink-0 items-center select-none sm:h-[134px] sm:w-[152px] ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/logo-dz-official.png"
        alt="Democratisch Zaanstad"
        width={152}
        height={134}
        decoding="async"
        loading="eager"
        className={`block h-full w-full object-contain transition-[filter] duration-300 ${
          compact
            ? "drop-shadow-[0_1px_2px_rgba(23,71,52,0.08)]"
            : "drop-shadow-[0_8px_16px_rgba(23,71,52,0.20)]"
        }`}
      />
    </div>
  );
}
