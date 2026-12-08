import { defineField, defineType } from "sanity";

export const siteInstellingenType = defineType({
  name: "siteInstellingen",
  title: "Site-instellingen",
  type: "document",
  groups: [
    { name: "algemeen", title: "Algemeen & Contact", default: true },
    { name: "socials", title: "Social media" },
    { name: "banners", title: "Homepage-banners" },
    { name: "pdf", title: "Verkiezingsprogramma (PDF)" },
    { name: "engels", title: "Engels (automatisch)" },
  ],
  fields: [
    defineField({
      name: "partijnaam",
      title: "Partijnaam",
      type: "string",
      group: "algemeen",
      initialValue: "Democratisch Zaanstad",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slogan",
      title: "Slogan",
      type: "string",
      group: "algemeen",
      initialValue: "Gewoon Gezond Verstand",
    }),
    defineField({
      name: "email",
      title: "Algemeen e-mailadres",
      type: "string",
      group: "algemeen",
      initialValue: "info@democratischzaanstad.nl",
    }),
    defineField({
      name: "opzegEmail",
      title: "E-mailadres ledenadministratie / opzeggingen",
      type: "string",
      group: "algemeen",
      initialValue: "ledenadministratie@democratischzaanstad.nl",
    }),
    defineField({
      name: "adres",
      title: "Bezoekadres",
      type: "string",
      group: "algemeen",
    }),
    defineField({
      name: "postbus",
      title: "Postbus",
      type: "string",
      group: "algemeen",
    }),
    defineField({
      name: "verkiezingsprogrammaPdf",
      title: "Verkiezingsprogramma (PDF-bestand)",
      type: "file",
      group: "pdf",
      options: { accept: "application/pdf" },
    }),
    defineField({
      name: "verkiezingsprogrammaPdfUrl",
      title: "Of directe PDF-link verkiezingsprogramma",
      type: "string",
      group: "pdf",
      description: "Optioneel: gebruik een directe link als het bestand extern staat.",
    }),
    defineField({
      name: "socials",
      title: "Social media & WhatsApp",
      type: "object",
      group: "socials",
      fields: [
        defineField({ name: "facebook", title: "Facebook URL", type: "url" }),
        defineField({ name: "instagram", title: "Instagram URL", type: "url" }),
        defineField({ name: "x", title: "X (Twitter) URL", type: "url" }),
        defineField({ name: "linkedin", title: "LinkedIn URL", type: "url" }),
        defineField({ name: "youtube", title: "YouTube URL", type: "url" }),
        defineField({
          name: "toonWhatsApp",
          title: "WhatsApp tonen op de website",
          description:
            "Schakel in om het WhatsApp-onderdeel op de voorpagina en de WhatsApp-link op de contactpagina te tonen. Staat standaard uit.",
          type: "boolean",
          initialValue: false,
        }),
        defineField({
          name: "whatsappKanaal",
          title: "WhatsApp Kanaal URL",
          type: "url",
        }),
        defineField({
          name: "whatsappNummer",
          title: "WhatsApp Nummer link (https://wa.me/...)",
          type: "url",
        }),
      ],
    }),
    defineField({
      name: "linkerBanner",
      title: "Homepage — Linker groene banner",
      type: "object",
      group: "banners",
      fields: [
        defineField({ name: "titel", title: "Titel", type: "string" }),
        defineField({ name: "tekst", title: "Korte introtekst", type: "text", rows: 3 }),
        defineField({ name: "linkTekst", title: "Linktekst", type: "string" }),
        defineField({ name: "linkUrl", title: "Linkpad", type: "string" }),
      ],
    }),
    defineField({
      name: "rechterBanner",
      title: "Homepage — Rechter groene banner",
      type: "object",
      group: "banners",
      fields: [
        defineField({ name: "titel", title: "Titel", type: "string" }),
        defineField({ name: "tekst", title: "Korte introtekst", type: "text", rows: 3 }),
        defineField({ name: "linkTekst", title: "Linktekst", type: "string" }),
        defineField({ name: "linkUrl", title: "Linkpad", type: "string" }),
      ],
    }),
    defineField({
      name: "slogan_en",
      title: "Slogan (Engels)",
      type: "string",
      group: "engels",
      description: "Automatisch vertaald (standaard: Simply Common Sense).",
    }),
    defineField({
      name: "linkerBanner_en",
      title: "Homepage — Linker groene banner (Engels)",
      type: "object",
      group: "engels",
      fields: [
        defineField({ name: "titel", title: "Title (EN)", type: "string" }),
        defineField({ name: "tekst", title: "Short intro text (EN)", type: "text", rows: 3 }),
        defineField({ name: "linkTekst", title: "Link label (EN)", type: "string" }),
      ],
    }),
    defineField({
      name: "rechterBanner_en",
      title: "Homepage — Rechter groene banner (Engels)",
      type: "object",
      group: "engels",
      fields: [
        defineField({ name: "titel", title: "Title (EN)", type: "string" }),
        defineField({ name: "tekst", title: "Short intro text (EN)", type: "text", rows: 3 }),
        defineField({ name: "linkTekst", title: "Link label (EN)", type: "string" }),
      ],
    }),
    defineField({
      name: "nlSourceHash",
      title: "Vertaal-hash (automatisch)",
      type: "string",
      group: "engels",
      readOnly: true,
      description: "Voorkomt dubbele vertalingen en webhook-lussen.",
    }),
    defineField({
      name: "enTranslatedAt",
      title: "Laatst vertaald op",
      type: "datetime",
      group: "engels",
      readOnly: true,
    }),
  ],
  preview: {
    prepare() {
      return {
        title: "Algemene site-instellingen",
        subtitle: "Democratisch Zaanstad",
      };
    },
  },
});
