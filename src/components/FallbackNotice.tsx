import React from "react";
import { Languages } from "lucide-react";
import { getMessages } from "@/i18n/messages";

interface FallbackNoticeProps {
  message?: string;
  className?: string;
}

const DEFAULT_FALLBACK_MESSAGE = getMessages("en").fallback.notice;

/**
 * Subtiele Engelstalige fallback-melding in Democratisch Zaanstad-huisstijl (#EAF2EE / #174734 / #FE5000)
 * wanneer een gloednieuw of nog niet vertaald Sanity-item tijdelijk in het Nederlands wordt getoond op /en/.
 */
export function FallbackNotice({
  message = DEFAULT_FALLBACK_MESSAGE,
  className = "",
}: FallbackNoticeProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      className={`flex items-start gap-3 rounded-xl border border-[#174734]/15 border-l-4 border-l-[#FE5000] bg-[#EAF2EE] px-4 py-3 text-sm font-medium text-[#174734] ${className}`}
    >
      <Languages className="mt-0.5 h-4 w-4 shrink-0 text-[#FE5000]" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}
