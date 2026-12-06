import type { Locale } from "@/i18n/config";

const DUTCH_MONTHS = [
  "januari",
  "februari",
  "maart",
  "april",
  "mei",
  "juni",
  "juli",
  "augustus",
  "september",
  "oktober",
  "november",
  "december",
];

const ENGLISH_MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function formatDate(isoDate: string, locale: Locale = "nl"): string {
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  const year = Number(parts[0]);
  const monthIdx = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  if (Number.isNaN(year) || Number.isNaN(day) || monthIdx < 0 || monthIdx > 11) {
    return isoDate;
  }
  const months = locale === "en" ? ENGLISH_MONTHS : DUTCH_MONTHS;
  return `${day} ${months[monthIdx]} ${year}`;
}

export function formatDutchDate(isoDate: string): string {
  return formatDate(isoDate, "nl");
}

export function getCategoryColor(categorie: string): string {
  switch (categorie.toLowerCase()) {
    case "wonen":
      return "bg-[#174734] text-white";
    case "verkeer":
      return "bg-[#FE5000] text-white";
    case "economie":
      return "bg-[#1E5B6B] text-white";
    case "groen & erfgoed":
      return "bg-[#2C6B43] text-white";
    case "veiligheid":
      return "bg-[#2B2B2B] text-white";
    case "zorg":
      return "bg-[#8A3B2B] text-white";
    case "duurzaamheid":
      return "bg-[#1E6B52] text-white";
    case "jeugd & sport":
      return "bg-[#D94400] text-white";
    default:
      return "bg-[#174734] text-white";
  }
}

export function getRoleBadgeStyle(role: string): string {
  switch (role) {
    case "Lijsttrekker":
      return "bg-[#FE5000] text-white";
    case "Fractievoorzitter":
      return "bg-[#174734] text-white";
    case "Raadslid":
      return "bg-[#225C44] text-white";
    case "Duoraadslid":
      return "bg-[#2E6B52] text-white";
    case "Bestuur":
      return "bg-[#2B2B2B] text-white";
    case "Fractiemedewerker":
      return "bg-[#4A5E56] text-white";
    case "Steunfractielid":
      return "bg-[#4A5E56] text-white";
    default:
      return "bg-[#174734] text-white";
  }
}
