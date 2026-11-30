import React from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Lock, Send } from "lucide-react";

interface ContactFormProps {
  status?: string;
  fout?: string;
  naam?: string;
  aan?: string;
  modus?: string;
}

const INPUT_CLASS =
  "mt-1.5 w-full rounded-xl border border-[#174734]/20 bg-white px-4 py-3 text-sm text-[#1A2420] placeholder:text-[#55615C]/60 shadow-2xs transition focus:border-[#174734] focus:outline-none focus:ring-2 focus:ring-[#174734]/20";

export function ContactForm({
  status,
  fout,
  naam,
  aan,
  modus,
}: ContactFormProps) {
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
          Bedankt voor je bericht{naam ? `, ${naam}` : ""}!
        </h3>
        <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-[#55615C]">
          Je bericht is goed ontvangen voor{" "}
          <strong className="text-[#1A2420]">{recipient}</strong>. Wij nemen zo
          spoedig mogelijk — uiterlijk binnen twee werkdagen — contact met je op.
        </p>
        {modus === "preview" && (
          <p className="mx-auto mt-4 max-w-lg rounded-xl border border-[#FE5000]/25 bg-[#FE5000]/[0.06] px-4 py-2.5 text-xs leading-relaxed text-[#1A2420]">
            <strong>Preview-modus actief:</strong> het formulier en de validatie
            werken volledig. Zodra SMTP of Resend in{" "}
            <code className="rounded bg-black/5 px-1 py-0.5 font-mono text-[11px]">
              .env.local
            </code>{" "}
            is ingesteld, wordt het bericht direct per e-mail afgeleverd.
          </p>
        )}
        <div className="mt-6">
          <Link
            href="/contact#contactformulier"
            className="inline-flex items-center justify-center rounded-xl border-2 border-[#174734] bg-white px-5 py-2.5 text-sm font-bold text-[#174734] transition hover:border-[#FE5000] hover:bg-[#FE5000] hover:text-white"
          >
            Nog een bericht versturen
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
      <h2 className="text-2xl font-extrabold tracking-tight text-[#174734]">
        Stuur ons een bericht
      </h2>
      <p className="mt-1.5 text-sm text-[#55615C]">
        Heb je een vraag, tip voor je dorp of wijk of wil je kennismaken? Vul
        het formulier in.
      </p>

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
          <span>
            {fout ||
              "Niet alle verplichte velden zijn correct ingevuld. Probeer het nog eens."}
          </span>
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-naam"
            className="block text-sm font-semibold text-[#1A2420]"
          >
            Naam <span className="text-[#FE5000]">*</span>
          </label>
          <input
            id="contact-naam"
            name="naam"
            type="text"
            required
            minLength={2}
            maxLength={120}
            autoComplete="name"
            placeholder="Je voor- en achternaam"
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-semibold text-[#1A2420]"
          >
            E-mailadres <span className="text-[#FE5000]">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={200}
            autoComplete="email"
            placeholder="naam@voorbeeld.nl"
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-onderwerp"
          className="block text-sm font-semibold text-[#1A2420]"
        >
          Onderwerp <span className="text-[#FE5000]">*</span>
        </label>
        <input
          id="contact-onderwerp"
          name="onderwerp"
          type="text"
          required
          minLength={3}
          maxLength={200}
          placeholder="Bijv. Vraag over verkeer in Krommenie"
          className={INPUT_CLASS}
        />
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-bericht"
          className="block text-sm font-semibold text-[#1A2420]"
        >
          Bericht <span className="text-[#FE5000]">*</span>
        </label>
        <textarea
          id="contact-bericht"
          name="bericht"
          rows={5}
          required
          minLength={10}
          maxLength={5000}
          placeholder="Waarmee kunnen wij je helpen?"
          className={INPUT_CLASS}
        />
      </div>

      <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="inline-flex items-center gap-1.5 text-xs text-[#55615C]">
          <Lock className="h-3.5 w-3.5 shrink-0 text-[#174734]" aria-hidden="true" />
          <span>Je gegevens worden vertrouwelijk en AVG-proof behandeld.</span>
        </p>

        <button
          type="submit"
          className="inline-flex w-full shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#174734] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#FE5000] sm:w-auto"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>Verstuur bericht</span>
        </button>
      </div>
    </form>
  );
}
