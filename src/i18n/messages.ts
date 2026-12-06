import nlMessages from "../../messages/nl.json";
import enMessages from "../../messages/en.json";
import type { Locale } from "./config";

export type Messages = typeof nlMessages;

const MESSAGE_MAP: Record<Locale, Messages> = {
  nl: nlMessages,
  en: enMessages,
};

export function getMessages(locale: Locale): Messages {
  return MESSAGE_MAP[locale] ?? nlMessages;
}

export function translateCategory(categorie: string, locale: Locale): string {
  const map = getMessages(locale).categories as Record<string, string>;
  return map[categorie] ?? categorie;
}

export function translateRole(role: string, locale: Locale): string {
  const map = getMessages(locale).roles as Record<string, string>;
  return map[role] ?? role;
}
