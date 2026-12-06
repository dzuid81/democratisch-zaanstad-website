import { defineField, defineType } from "sanity";

export const standpuntType = defineType({
  name: "standpunt",
  title: "Standpunt",
  type: "document",
  groups: [
    { name: "nederlands", title: "Nederlands", default: true },
    { name: "engels", title: "Engels (automatisch)" },
  ],
  fields: [
    defineField({
      name: "thema",
      title: "Thema-titel",
      type: "string",
      group: "nederlands",
      description: "Bijvoorbeeld: Wonen voor Zaankanters of Veilige & schone wijken.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "URL-slug",
      type: "slug",
      group: "nederlands",
      options: { source: "thema", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "korteSamenvatting",
      title: "Korte samenvatting (voor homepage-tegel)",
      type: "text",
      rows: 3,
      group: "nederlands",
      description: "Maximaal 2 zinnen voor de groene prioriteiten-tegels op de homepage.",
      validation: (rule) => rule.required().max(180),
    }),
    defineField({
      name: "uitgebreideTekst",
      title: "Uitgebreide tekst (voor de standpuntenpagina)",
      type: "array",
      group: "nederlands",
      of: [{ type: "block" }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "kernpunten",
      title: "Belangrijkste speerpunten (opsomming)",
      type: "array",
      group: "nederlands",
      of: [{ type: "string" }],
      description: "Korte concrete actiepunten die onder het standpunt worden uitgelicht.",
    }),
    defineField({
      name: "quote",
      title: "Citaat (slotzin onderaan het standpunt)",
      type: "string",
      group: "nederlands",
      description:
        "Krachtige slotzin (15–25 woorden, zonder aanhalingstekens) voor het citaatblok onderaan.",
    }),
    defineField({
      name: "volgorde",
      title: "Volgorde",
      type: "number",
      group: "nederlands",
      description: "Bepaalt de positie in het raster op de homepage en op de standpuntenpagina (1 t/m 11).",
      initialValue: 1,
      validation: (rule) => rule.required().integer().min(1),
    }),
    defineField({
      name: "thema_en",
      title: "Theme title (EN)",
      type: "string",
      group: "engels",
    }),
    defineField({
      name: "korteSamenvatting_en",
      title: "Short summary (EN)",
      type: "text",
      rows: 3,
      group: "engels",
    }),
    defineField({
      name: "uitgebreideTekst_en",
      title: "Full text (EN)",
      type: "array",
      group: "engels",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "kernpunten_en",
      title: "Key priorities (EN)",
      type: "array",
      group: "engels",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "quote_en",
      title: "Quote (EN)",
      type: "string",
      group: "engels",
    }),
    defineField({
      name: "nlSourceHash",
      title: "Vertaal-hash (automatisch)",
      type: "string",
      group: "engels",
      readOnly: true,
    }),
    defineField({
      name: "enTranslatedAt",
      title: "Laatst vertaald op",
      type: "datetime",
      group: "engels",
      readOnly: true,
    }),
  ],
  orderings: [
    {
      title: "Volgorde (oplopend)",
      name: "volgordeAsc",
      by: [{ field: "volgorde", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "thema",
      volgorde: "volgorde",
    },
    prepare({ title, volgorde }) {
      return {
        title: `${volgorde ?? "-"}. ${title}`,
      };
    },
  },
});
