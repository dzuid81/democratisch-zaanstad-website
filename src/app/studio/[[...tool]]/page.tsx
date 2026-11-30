import type { Metadata } from "next";
import StudioClient from "./StudioClient";

export const metadata: Metadata = {
  title: "CMS Beheer — Democratisch Zaanstad",
  description: "Nederlandstalige Sanity Studio voor Democratisch Zaanstad.",
  robots: { index: false, follow: false },
};

export default function StudioPage() {
  return <StudioClient />;
}
