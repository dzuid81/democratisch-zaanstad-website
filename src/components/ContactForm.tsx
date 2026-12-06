import React from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Lock, Send } from "lucide-react";
import { localizePath, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

interface ContactFormProps {
  status?: string;
  fout?: string;
  naam?: string;
  aan?: string;
  modus?: string;
  locale?: Locale;
}

const INPUT_CLASS =
  "mt-1.5 w-full rounded-xl border border-[#174734]/20 bg-white px-4 py-3 text-sm text-[#1A2420] placeholder:text-[#55615C]/60 shadow-2xs transition focus:border-[#174734] focus:outline-none focus:ring-2 focus:ring-[#174734]/20";

export function ContactForm({
  status,
  fout,
  naam,
  aan,
  modus,
  locale = "nl",
}: ContactFormProps) {
  const f = getMessages(locale).contactPage.form;
  const isSuccess = status === "ok";
  const isError = status === "error";
  const recipient = aan || "info@democratischzaanstad.nl";

  if (isSuccess) {
    return (
      <div
        id="contactformulier"
        role="status"
        className="scroll-mt-28 rounded-3xl border border-[#174734]/15 bg-white p-8 text-center shadow-sm sm:p-10"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#174734]/10 text-[#174734]">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </div>
        <h3 className="mt-5 text-2xl font-extrabold text-[#174734]">
          {f.successTitle}
          {naam ? `, ${naam}` : ""}!
        </h3>
        <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-[#55615C]">
          {f.successBodyBefore}{" "}
          <strong className="text-[#1A2420]">{recipient}</strong>.{" "}
          {f.successBodyAfter}
        </p>
        {modus === "preview" && (
          <p className="mx-auto mt-4 max-w-lg rounded-xl border border-[#FE5000]/25 bg-[#FE5000]/[0.06] px-4 py-2.5 text-xs leading-relaxed text-[#1A2420]">
            {f.previewNote}
          </p>
        )}
        <div className="mt-6">
          <Link
            href={localizePath("/contact#contactformulier", locale)}
            className="inline-flex items-center justify-center rounded-xl border-2 border-[#174734] bg-white px-5 py-2.5 text-sm font-bold text-[#174734] transition hover:border-[#FE5000] hover:bg-[#FE5000] hover:text-white"
          >
            {f.sendAnother}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      id="contactformulier"
      action="/api/contact"
      method="POST"
      className="scroll-mt-28 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/8 sm:p-9"
    >
      <input type="hidden" name="locale" value={locale} />

      <h2 className="text-2xl font-extrabold tracking-tight text-[#174734]">
        {f.heading}
      </h2>
      <p className="mt-1.5 text-sm text-[#55615C]">{f.intro}</p>

      {/* Verborgen honeypot-veld tegen geautomatiseerde spam */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {isError && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#FE5000]/30 bg-[#FE5000]/10 px-4 py-3 text-sm text-[#1A2420]"
        >
          <AlertCircle
            className="mt-0.5 h-5 w-5 shrink-0 text-[#FE5000]"
            aria-hidden="true"
          />
          <span>{fout || f.defaultError}</span>
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-naam"
            className="block text-sm font-semibold text-[#1A2420]"
          >
            {f.name} <span className="text-[#FE5000]">*</span>
          </label>
          <input
            id="contact-naam"
            name="naam"
            type="text"
            required
            minLength={2}
            maxLength={120}
            autoComplete="name"
            placeholder={f.namePlaceholder}
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-semibold text-[#1A2420]"
          >
            {f.email} <span className="text-[#FE5000]">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={200}
            autoComplete="email"
            placeholder={f.emailPlaceholder}
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-onderwerp"
          className="block text-sm font-semibold text-[#1A2420]"
        >
          {f.subject} <span className="text-[#FE5000]">*</span>
        </label>
        <input
          id="contact-onderwerp"
          name="onderwerp"
          type="text"
          required
          minLength={3}
          maxLength={200}
          placeholder={f.subjectPlaceholder}
          className={INPUT_CLASS}
        />
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-bericht"
          className="block text-sm font-semibold text-[#1A2420]"
        >
          {f.message} <span className="text-[#FE5000]">*</span>
        </label>
        <textarea
          id="contact-bericht"
          name="bericht"
          rows={5}
          required
          minLength={10}
          maxLength={5000}
          placeholder={f.messagePlaceholder}
          className={INPUT_CLASS}
        />
      </div>

      <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="inline-flex items-center gap-1.5 text-xs text-[#55615C]">
          <Lock className="h-3.5 w-3.5 shrink-0 text-[#174734]" aria-hidden="true" />
          <span>{f.privacyNote}</span>
        </p>

        <button
          type="submit"
          className="inline-flex w-full shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#174734] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#FE5000] sm:w-auto"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{f.submit}</span>
        </button>
      </div>
    </form>
  );
}
