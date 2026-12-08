import Link from "next/link";
import { ArrowRight, ExternalLink, Quote, ShieldCheck } from "lucide-react";
import { type Locale, localizePath } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

export const CLUBCOLLECT_SIGNUP_URL =
  "https://app.clubcollect.com/signup/4913bccd-a8ec-4ced-9104-d11c2da73a76";

interface WordLidFormProps {
  opzegEmail: string;
  locale?: Locale;
}

export function WordLidForm({ opzegEmail, locale = "nl" }: WordLidFormProps) {
  const f = getMessages(locale).wordLidPage.form;

  const highlights = [
    { title: f.highlight1Title, desc: f.highlight1Desc },
    { title: f.highlight2Title, desc: f.highlight2Desc },
    { title: f.highlight3Title, desc: f.highlight3Desc },
  ];

  return (
    <div className="mx-auto max-w-4xl">
      <div className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-black/8">
        {/* Bovenbalk met AVG-keurmerk en verwachte invultijd */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/8 bg-[#FAF8F5] px-5 py-4 sm:px-8">
          <div className="flex items-center gap-2.5 text-sm font-semibold text-[#174734]">
            <ShieldCheck
              className="h-5 w-5 shrink-0 text-[#174734]"
              aria-hidden="true"
            />
            <span>{f.topbarBadge}</span>
          </div>
          <span className="text-xs font-semibold text-[#55615C] sm:text-sm">
            {f.durationLabel}
          </span>
        </div>

        {/* Hoofdkaart: overzichtelijke kenmerken + directe knop naar ClubCollect */}
        <div className="p-6 text-center sm:p-10">
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 sm:gap-4">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E4DED5] bg-[#FAF8F5] px-4 py-4 text-center"
              >
                <p className="text-lg font-extrabold tracking-tight text-[#174734]">
                  {item.title}
                </p>
                <p className="mt-1 text-sm text-[#55615C]">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <a
              href={CLUBCOLLECT_SIGNUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#174734] px-8 py-4 text-base font-bold text-white shadow-sm transition hover:bg-[#0F3325] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#FE5000] sm:w-auto sm:text-lg"
            >
              <span>{f.ctaButton}</span>
              <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              <ExternalLink
                className="h-4 w-4 shrink-0 opacity-80"
                aria-hidden="true"
              />
            </a>
          </div>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#55615C]">
            {f.ctaSubtext}
          </p>

          <p className="mt-4 text-xs text-[#55615C]">
            <Link
              href={localizePath("/juridisch/privacy-policy", locale)}
              className="font-semibold text-[#174734] underline hover:text-[#FE5000]"
            >
              {f.privacyPolicyLink}
            </Link>
            {" · "}
            {f.cancelNote}{" "}
            <a
              href={`mailto:${opzegEmail}`}
              className="font-semibold text-[#174734] underline hover:text-[#FE5000]"
            >
              {opzegEmail}
            </a>
          </p>
        </div>
      </div>

      {/* AVG- en opzeginformatie onder het inschrijfkader */}
      <blockquote className="mt-8 rounded-2xl border-l-4 border-[#FE5000] bg-white p-5 text-sm leading-relaxed text-[#55615C] shadow-xs ring-1 ring-black/5 sm:p-6">
        <div className="flex items-start gap-3">
          <Quote
            className="mt-0.5 h-6 w-6 shrink-0 text-[#FE5000]/75"
            aria-hidden="true"
          />
          <p className="italic">
            &ldquo;{f.gdprQuoteBefore}{" "}
            <a
              href={`mailto:${opzegEmail}`}
              className="font-semibold text-[#174734] not-italic underline hover:text-[#FE5000]"
            >
              {opzegEmail}
            </a>
            .&rdquo;
          </p>
        </div>
      </blockquote>
    </div>
  );
}
