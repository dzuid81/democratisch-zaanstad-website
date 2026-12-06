import React from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  ExternalLink,
  Landmark,
  Quote,
  ShieldCheck,
} from "lucide-react";
import { CONTRIBUTIE_BEDRAG_LABEL } from "@/lib/clubcollect";
import { localizePath, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

export const CLUBCOLLECT_SIGNUP_URL =
  "https://app.clubcollect.com/signup/4913bccd-a8ec-4ced-9104-d11c2da73a76";

interface WordLidFormProps {
  opzegEmail: string;
  status?: string;
  fout?: string;
  naam?: string;
  betaalmethode?: string;
  modus?: string;
  referentie?: string;
  locale?: Locale;
}

const FORM_STYLES = `
  .dz-ideal-info,
  .dz-incasso-velden {
    display: none;
  }
  .dz-betaling-groep:has(#betaal-ideal:checked) .dz-ideal-info {
    display: block;
  }
  .dz-betaling-groep:has(#betaal-incasso:checked) .dz-incasso-velden {
    display: block;
  }
  .dz-betaling-groep:has(#betaal-ideal:checked) .dz-betaal-kaart-ideal,
  .dz-betaling-groep:has(#betaal-incasso:checked) .dz-betaal-kaart-incasso {
    border-color: #174734;
    background-color: rgba(23, 71, 52, 0.05);
    box-shadow: 0 0 0 1px #174734;
  }
  .dz-geslacht-optie:has(input:checked) {
    border-color: #174734;
    background-color: rgba(23, 71, 52, 0.06);
    color: #174734;
    box-shadow: 0 0 0 1px #174734;
  }
`;

const INPUT_CLASS =
  "mt-1.5 block w-full rounded-xl border border-[#174734]/20 bg-white px-3.5 py-2.5 text-sm text-[#1A2420] placeholder:text-[#55615C]/60 shadow-2xs transition focus:border-[#174734] focus:outline-none focus:ring-2 focus:ring-[#174734]/20";

const LABEL_CLASS = "block text-sm font-semibold text-[#1A2420]";

export function WordLidForm({
  opzegEmail,
  status,
  fout,
  naam,
  betaalmethode,
  modus,
  referentie,
  locale = "nl",
}: WordLidFormProps) {
  const f = getMessages(locale).wordLidPage.form;
  const isSuccess = status === "ok";
  const isError = status === "error";
  const defaultIncasso = betaalmethode === "incasso";

  return (
    <div className="mx-auto max-w-4xl">
      <style dangerouslySetInnerHTML={{ __html: FORM_STYLES }} />

      <div className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-black/8">
        {/* Bovenbalk met keurmerk en alternatieve ClubCollect-link */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/8 bg-[#FAF8F5] px-5 py-4 sm:px-8">
          <div className="flex items-center gap-2.5 text-sm font-semibold text-[#174734]">
            <ShieldCheck
              className="h-5 w-5 shrink-0 text-[#174734]"
              aria-hidden="true"
            />
            <span>{f.topbarBadge}</span>
          </div>
          <a
            href={CLUBCOLLECT_SIGNUP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#174734]/25 bg-white px-3.5 py-1.5 text-xs font-bold text-[#174734] transition hover:border-[#FE5000] hover:bg-[#FE5000] hover:text-white sm:text-sm"
          >
            <span>{f.openClubCollect}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Bevestigingsmelding na succesvolle aanmelding */}
        {isSuccess ? (
          <div className="p-6 sm:p-10">
            <div
              role="status"
              className="rounded-2xl border border-[#174734]/20 bg-[#174734]/[0.04] p-6 sm:p-8"
            >
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#174734] text-white">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-xl font-extrabold text-[#174734] sm:text-2xl">
                    {f.successTitle}
                    {naam ? `, ${naam}` : ""}!
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-[#1A2420]">
                    {f.successBody}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#55615C]">
                    {betaalmethode === "incasso"
                      ? f.successDirectDebit
                      : f.successIdeal}
                  </p>
                  {referentie && (
                    <p className="mt-3 text-xs font-semibold text-[#55615C]">
                      {f.reference}{" "}
                      <span className="font-mono text-[#174734]">
                        {referentie}
                      </span>
                    </p>
                  )}
                  {modus === "preview" && (
                    <p className="mt-3 rounded-xl border border-[#FE5000]/25 bg-[#FE5000]/[0.06] px-4 py-2.5 text-xs leading-relaxed text-[#1A2420]">
                      {f.previewNote}
                    </p>
                  )}
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      href={localizePath("/word-lid#aanmelden", locale)}
                      className="inline-flex items-center gap-2 rounded-xl border-2 border-[#174734] bg-white px-5 py-2.5 text-sm font-bold text-[#174734] transition hover:border-[#FE5000] hover:bg-[#FE5000] hover:text-white"
                    >
                      {f.registerAnother}
                    </Link>
                    <Link
                      href={localizePath("/standpunten", locale)}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#174734] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#FE5000]"
                    >
                      <span>{f.viewPositions}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Puur HTML-formulier (werkt 100% zonder client-side JavaScript) */
          <form
            action="/api/word-lid"
            method="POST"
            className="divide-y divide-black/8"
          >
            <input type="hidden" name="locale" value={locale} />

            {/* Honeypot tegen spambots */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="lid-website">Website</label>
              <input
                id="lid-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            {isError && (
              <div className="bg-[#FE5000]/[0.07] px-5 py-4 sm:px-8">
                <div
                  role="alert"
                  className="flex items-start gap-3 text-sm text-[#1A2420]"
                >
                  <AlertCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#FE5000]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-bold text-[#174734]">{f.errorHeading}</p>
                    <p className="mt-0.5 text-[#55615C]">
                      {fout || f.defaultError}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Stap 1: Persoonsgegevens */}
            <div className="p-5 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#174734] text-xs font-extrabold text-white">
                  1
                </span>
                <div>
                  <h3 className="text-lg font-extrabold text-[#174734]">
                    {f.step1Title}
                  </h3>
                  <p className="text-xs text-[#55615C]">{f.step1Sub}</p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-12">
                <div className="sm:col-span-3">
                  <label htmlFor="lid-aanhef" className={LABEL_CLASS}>
                    {f.salutation}
                  </label>
                  <select
                    id="lid-aanhef"
                    name="aanhef"
                    defaultValue=""
                    className={INPUT_CLASS}
                  >
                    <option value="">{f.salutationChoose}</option>
                    <option value="Dhr.">{f.salutationMr}</option>
                    <option value="Mevr.">{f.salutationMs}</option>
                    <option value="Anders">{f.salutationOther}</option>
                  </select>
                </div>

                <div className="sm:col-span-3">
                  <label htmlFor="lid-voorletters" className={LABEL_CLASS}>
                    {f.initials}
                  </label>
                  <input
                    id="lid-voorletters"
                    name="voorletters"
                    type="text"
                    maxLength={30}
                    placeholder={f.initialsPlaceholder}
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="sm:col-span-6">
                  <label htmlFor="lid-voornaam" className={LABEL_CLASS}>
                    {f.firstName}
                  </label>
                  <input
                    id="lid-voornaam"
                    name="voornaam"
                    type="text"
                    maxLength={80}
                    autoComplete="given-name"
                    placeholder={f.firstNamePlaceholder}
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="sm:col-span-4">
                  <label htmlFor="lid-tussenvoegsel" className={LABEL_CLASS}>
                    {f.prefix}
                  </label>
                  <input
                    id="lid-tussenvoegsel"
                    name="tussenvoegsel"
                    type="text"
                    maxLength={40}
                    autoComplete="additional-name"
                    placeholder={f.prefixPlaceholder}
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="sm:col-span-8">
                  <label htmlFor="lid-achternaam" className={LABEL_CLASS}>
                    {f.lastName} <span className="text-[#FE5000]">*</span>
                  </label>
                  <input
                    id="lid-achternaam"
                    name="achternaam"
                    type="text"
                    required
                    minLength={2}
                    maxLength={120}
                    autoComplete="family-name"
                    placeholder={f.lastNamePlaceholder}
                    className={INPUT_CLASS}
                  />
                </div>

                {/* Geslacht (verplicht conform ClubCollect) */}
                <fieldset className="sm:col-span-7">
                  <legend className={LABEL_CLASS}>
                    {f.gender} <span className="text-[#FE5000]">*</span>
                  </legend>
                  <div className="mt-1.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {[
                      { id: "geslacht-man", value: "man", label: f.genderMale },
                      {
                        id: "geslacht-vrouw",
                        value: "vrouw",
                        label: f.genderFemale,
                      },
                      {
                        id: "geslacht-onbekend",
                        value: "onbekend",
                        label: f.genderOther,
                      },
                    ].map((opt) => (
                      <label
                        key={opt.id}
                        htmlFor={opt.id}
                        className="dz-geslacht-optie flex cursor-pointer items-center gap-2 rounded-xl border border-[#174734]/20 bg-white px-3 py-2.5 text-sm font-medium text-[#1A2420] transition hover:border-[#FE5000]"
                      >
                        <input
                          id={opt.id}
                          name="geslacht"
                          type="radio"
                          value={opt.value}
                          required
                          className="h-4 w-4 shrink-0 accent-[#174734]"
                        />
                        <span className="leading-tight">{opt.label}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="sm:col-span-5">
                  <label htmlFor="lid-geboortedatum" className={LABEL_CLASS}>
                    {f.birthDate}
                  </label>
                  <input
                    id="lid-geboortedatum"
                    name="geboortedatum"
                    type="date"
                    autoComplete="bday"
                    className={INPUT_CLASS}
                  />
                </div>
              </div>
            </div>

            {/* Stap 2: Contact- en adresgegevens */}
            <div className="p-5 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#174734] text-xs font-extrabold text-white">
                  2
                </span>
                <div>
                  <h3 className="text-lg font-extrabold text-[#174734]">
                    {f.step2Title}
                  </h3>
                  <p className="text-xs text-[#55615C]">{f.step2Sub}</p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-12">
                <div className="sm:col-span-7">
                  <label htmlFor="lid-email" className={LABEL_CLASS}>
                    {f.email} <span className="text-[#FE5000]">*</span>
                  </label>
                  <input
                    id="lid-email"
                    name="email"
                    type="email"
                    required
                    maxLength={200}
                    autoComplete="email"
                    placeholder={f.emailPlaceholder}
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="sm:col-span-5">
                  <label htmlFor="lid-telefoon" className={LABEL_CLASS}>
                    {f.phone}
                  </label>
                  <input
                    id="lid-telefoon"
                    name="telefoon"
                    type="tel"
                    maxLength={40}
                    autoComplete="tel"
                    placeholder={f.phonePlaceholder}
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="sm:col-span-7">
                  <label htmlFor="lid-straat" className={LABEL_CLASS}>
                    {f.street} <span className="text-[#FE5000]">*</span>
                  </label>
                  <input
                    id="lid-straat"
                    name="straat"
                    type="text"
                    required
                    minLength={2}
                    maxLength={120}
                    autoComplete="address-line1"
                    placeholder={f.streetPlaceholder}
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="sm:col-span-3">
                  <label htmlFor="lid-huisnummer" className={LABEL_CLASS}>
                    {f.houseNumber} <span className="text-[#FE5000]">*</span>
                  </label>
                  <input
                    id="lid-huisnummer"
                    name="huisnummer"
                    type="text"
                    required
                    maxLength={20}
                    placeholder="12"
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="lid-toevoeging" className={LABEL_CLASS}>
                    {f.addition}
                  </label>
                  <input
                    id="lid-toevoeging"
                    name="toevoeging"
                    type="text"
                    maxLength={20}
                    placeholder="A"
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="sm:col-span-4">
                  <label htmlFor="lid-postcode" className={LABEL_CLASS}>
                    {f.postalCode} <span className="text-[#FE5000]">*</span>
                  </label>
                  <input
                    id="lid-postcode"
                    name="postcode"
                    type="text"
                    required
                    maxLength={16}
                    autoComplete="postal-code"
                    placeholder="1506 CB"
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="sm:col-span-5">
                  <label htmlFor="lid-woonplaats" className={LABEL_CLASS}>
                    {f.city} <span className="text-[#FE5000]">*</span>
                  </label>
                  <input
                    id="lid-woonplaats"
                    name="woonplaats"
                    type="text"
                    required
                    minLength={2}
                    maxLength={120}
                    autoComplete="address-level2"
                    placeholder={f.cityPlaceholder}
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="sm:col-span-3">
                  <label htmlFor="lid-land" className={LABEL_CLASS}>
                    {f.country}
                  </label>
                  <select
                    id="lid-land"
                    name="land"
                    defaultValue="NL"
                    autoComplete="country"
                    className={INPUT_CLASS}
                  >
                    <option value="NL">{f.countryNL}</option>
                    <option value="BE">{f.countryBE}</option>
                    <option value="DE">{f.countryDE}</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Stap 3: Lidmaatschap & betaalmethode (pure CSS :has() toggle zonder JS) */}
            <div className="dz-betaling-groep relative p-5 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#174734] text-xs font-extrabold text-white">
                  3
                </span>
                <div>
                  <h3 className="text-lg font-extrabold text-[#174734]">
                    {f.step3Title}
                  </h3>
                  <p className="text-xs text-[#55615C]">{f.step3Sub}</p>
                </div>
              </div>

              {/* Contributieoverzicht */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#174734]/15 bg-[#174734]/[0.04] px-5 py-4">
                <div>
                  <p className="text-xs font-bold tracking-wider text-[#FE5000] uppercase">
                    {f.duesCardEyebrow}
                  </p>
                  <p className="mt-0.5 text-base font-extrabold text-[#174734]">
                    {f.duesCardTitle}
                  </p>
                </div>
                <p className="text-2xl font-extrabold text-[#174734]">
                  {CONTRIBUTIE_BEDRAG_LABEL}
                </p>
              </div>

              {/* Keuze betaalmethode */}
              <fieldset className="mt-5">
                <legend className={LABEL_CLASS}>
                  {f.paymentLegend} <span className="text-[#FE5000]">*</span>
                </legend>
                <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label
                    htmlFor="betaal-ideal"
                    className="dz-betaal-kaart-ideal flex cursor-pointer items-start gap-3 rounded-2xl border-2 border-[#174734]/20 bg-white p-4 transition hover:border-[#FE5000]"
                  >
                    <input
                      id="betaal-ideal"
                      name="betaalmethode"
                      type="radio"
                      value="ideal"
                      defaultChecked={!defaultIncasso}
                      required
                      className="mt-1 h-4 w-4 shrink-0 accent-[#174734]"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 font-bold text-[#174734]">
                        <CreditCard
                          className="h-4 w-4 shrink-0 text-[#FE5000]"
                          aria-hidden="true"
                        />
                        <span>iDEAL</span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#55615C]">
                        {f.idealDesc}
                      </p>
                    </div>
                  </label>

                  <label
                    htmlFor="betaal-incasso"
                    className="dz-betaal-kaart-incasso flex cursor-pointer items-start gap-3 rounded-2xl border-2 border-[#174734]/20 bg-white p-4 transition hover:border-[#FE5000]"
                  >
                    <input
                      id="betaal-incasso"
                      name="betaalmethode"
                      type="radio"
                      value="incasso"
                      defaultChecked={defaultIncasso}
                      required
                      className="mt-1 h-4 w-4 shrink-0 accent-[#174734]"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 font-bold text-[#174734]">
                        <Landmark
                          className="h-4 w-4 shrink-0 text-[#FE5000]"
                          aria-hidden="true"
                        />
                        <span>{f.directDebitTitle}</span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#55615C]">
                        {f.directDebitDesc}
                      </p>
                    </div>
                  </label>
                </div>
              </fieldset>

              {/* Pure CSS paneel bij iDEAL */}
              <div className="dz-ideal-info mt-4 rounded-2xl border border-[#174734]/15 bg-[#FAF8F5] px-4 py-3.5 text-sm text-[#55615C]">
                {f.idealInfo}
              </div>

              {/* Pure CSS paneel bij Automatische incasso (IBAN + SEPA-machtiging) */}
              <div className="dz-incasso-velden mt-4 rounded-2xl border border-[#174734]/20 bg-[#FAF8F5] p-5">
                <p className="text-sm font-bold text-[#174734]">
                  {f.sepaHeading}
                </p>
                <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-12">
                  <div className="sm:col-span-7">
                    <label htmlFor="lid-iban" className={LABEL_CLASS}>
                      {f.iban} <span className="text-[#FE5000]">*</span>
                    </label>
                    <input
                      id="lid-iban"
                      name="iban"
                      type="text"
                      maxLength={34}
                      placeholder="NL91 ABNA 0417 1643 00"
                      className={`${INPUT_CLASS} font-mono uppercase`}
                    />
                  </div>
                  <div className="sm:col-span-5">
                    <label htmlFor="lid-rekeninghouder" className={LABEL_CLASS}>
                      {f.accountHolder}
                    </label>
                    <input
                      id="lid-rekeninghouder"
                      name="rekeninghouder"
                      type="text"
                      maxLength={120}
                      placeholder={f.accountHolderPlaceholder}
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <label
                  htmlFor="lid-machtiging"
                  className="mt-4 flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-[#55615C]"
                >
                  <input
                    id="lid-machtiging"
                    name="machtiging"
                    type="checkbox"
                    className="mt-0.5 h-4 w-4 shrink-0 rounded accent-[#174734]"
                  />
                  <span>{f.sepaMandate}</span>
                </label>
              </div>

              {/* Akkoord + Verzendknop */}
              <div className="mt-6 border-t border-black/8 pt-6">
                <label
                  htmlFor="lid-akkoord"
                  className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-[#55615C]"
                >
                  <input
                    id="lid-akkoord"
                    name="akkoord"
                    type="checkbox"
                    required
                    className="mt-1 h-4 w-4 shrink-0 rounded accent-[#174734]"
                  />
                  <span>
                    {f.consentBefore}{" "}
                    <Link
                      href={localizePath("/juridisch/privacy-policy", locale)}
                      className="font-semibold text-[#174734] underline hover:text-[#FE5000]"
                    >
                      {f.privacyPolicyLink}
                    </Link>
                    . <span className="text-[#FE5000]">*</span>
                  </span>
                </label>

                <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                  <p className="text-xs text-[#55615C]">
                    {f.cancelNote}{" "}
                    <a
                      href={`mailto:${opzegEmail}`}
                      className="font-semibold text-[#174734] underline hover:text-[#FE5000]"
                    >
                      {opzegEmail}
                    </a>
                  </p>
                  <button
                    type="submit"
                    className="inline-flex w-full shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#174734] px-7 py-3.5 text-base font-bold text-white shadow-sm transition hover:bg-[#FE5000] sm:w-auto"
                  >
                    <span>{f.submit}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </form>
        )}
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
