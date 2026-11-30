import { defineField, defineType } from "sanity";

export const siteInstellingenType = defineType({
  name: "siteInstellingen",
  title: "Site-instellingen",
  type: "document",
  fields: [
    defineField({
      name: "partijnaam",
      title: "Partijnaam",
      type: "string",
      initialValue: "Democratisch Zaanstad",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slogan",
      title: "Slogan",
      type: "string",
      initialValue: "Gewoon Gezond Verstand",
    }),
    defineField({
      name: "email",
      title: "Algemeen e-mailadres",
      type: "string",
      initialValue: "info@democratischzaanstad.nl",
    }),
    defineField({
      name: "opzegEmail",
      title: "E-mailadres ledenadministratie / opzeggingen",
      type: "string",
      initialValue: "ledenadministratie@democratischzaanstad.nl",
    }),
    defineField({
      name: "adres",
      title: "Bezoekadres",
      type: "string",
    }),
    defineField({
      name: "postbus",
      title: "Postbus",
      type: "string",
    }),
    defineField({
      name: "verkiezingsprogrammaPdf",
      title: "Verkiezingsprogramma (PDF-bestand)",
      type: "file",
      options: { accept: "application/pdf" },
    }),
    defineField({
      name: "verkiezingsprogrammaPdfUrl",
      title: "Of directe PDF-link verkiezingsprogramma",
      type: "string",
      description: "Optioneel: gebruik een directe link als het bestand extern staat.",
    }),
    defineField({
      name: "socials",
      title: "Social media & WhatsApp",
      type: "object",
      fields: [
        defineField({ name: "facebook", title: "Facebook URL", type: "url" }),
        defineField({ name: "instagram", title: "Instagram URL", type: "url" }),
        defineField({ name: "x", title: "X (Twitter) URL", type: "url" }),
        defineField({ name: "linkedin", title: "LinkedIn URL", type: "url" }),
        defineField({ name: "youtube", title: "YouTube URL", type: "url" }),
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
      fields: [
        defineField({ name: "titel", title: "Titel", type: "string" }),
        defineField({ name: "tekst", title: "Korte introtekst", type: "text", rows: 3 }),
        defineField({ name: "linkTekst", title: "Linktekst", type: "string" }),
        defineField({ name: "linkUrl", title: "Linkpad", type: "string" }),
      ],
    }),
    defineField({
      name: "rechterBanner",
      title: "Homepage — Rechter oranje banner",
      type: "object",
      fields: [
        defineField({ name: "titel", title: "Titel", type: "string" }),
        defineField({ name: "tekst", title: "Korte introtekst", type: "text", rows: 3 }),
        defineField({ name: "linkTekst", title: "Linktekst", type: "string" }),
        defineField({ name: "linkUrl", title: "Linkpad", type: "string" }),
      ],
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
