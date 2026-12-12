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
export function Logo({ className = "" }: LogoProps) {
  return (
    <div
      className={`relative -ml-3 flex h-[136px] w-[150px] shrink-0 items-center select-none sm:-ml-4 sm:h-[176px] sm:w-[192px] ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/logo-dz-official.webp"
        alt="Democratisch Zaanstad"
        width={192}
        height={176}
        decoding="async"
        loading="eager"
        className="block h-full w-full translate-y-[4px] object-contain sm:translate-y-[6px]"
      />
    </div>
  );
}
