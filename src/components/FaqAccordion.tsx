import React from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/types/content";

interface FaqAccordionProps {
  items: FaqItem[];
}

/**
 * Volledig native HTML <details>/<summary> accordeon:
 * werkt direct en betrouwbaar in elke browser én in beperkte preview-sandboxes zonder JavaScript.
 */
export function FaqAccordion({ items }: FaqAccordionProps) {
  return (
    <div className="divide-y divide-black/10 overflow-hidden rounded-3xl bg-white shadow-xs ring-1 ring-black/8">
      {items.map((item, index) => (
        <details
          key={item._id}
          name="dz-faq"
          open={index === 0}
          className="group"
        >
          <summary
            id={`faq-btn-${item._id}`}
            className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-left transition hover:bg-[#FAF8F5] sm:px-8 [&::-webkit-details-marker]:hidden"
          >
            <span className="text-base font-bold text-[#1A2420] sm:text-lg">
              {item.vraag}
            </span>
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F6F3EE] text-[#174734] transition-colors group-open:bg-[#FE5000] group-open:text-white"
              aria-hidden="true"
            >
              <ChevronDown className="h-4 w-4 transition-transform duration-200 group-open:rotate-180" />
            </span>
          </summary>

          <div
            id={`faq-panel-${item._id}`}
            className="px-6 pt-0 pb-6 text-base leading-relaxed text-[#55615C] sm:px-8"
          >
            {item.antwoord}
          </div>
        </details>
      ))}
    </div>
  );
}
