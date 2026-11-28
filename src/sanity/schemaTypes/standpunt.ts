import { defineField, defineType } from "sanity";

export const standpuntType = defineType({
  name: "standpunt",
  title: "Standpunt",
  type: "document",
  fields: [
    defineField({
      name: "thema",
      title: "Thema-titel",
      type: "string",
      description: "Bijvoorbeeld: Wonen voor Zaankanters of Veilige & schone wijken.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "URL-slug",
      type: "slug",
      options: { source: "thema", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "korteSamenvatting",
      title: "Korte samenvatting (voor homepage-tegel)",
      type: "text",
      rows: 3,
      description: "Maximaal 2 zinnen voor de groene prioriteiten-tegels op de homepage.",
      validation: (rule) => rule.required().max(180),
    }),
    defineField({
      name: "uitgebreideTekst",
      title: "Uitgebreide tekst (voor de standpuntenpagina)",
      type: "array",
      of: [{ type: "block" }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "kernpunten",
      title: "Belangrijkste speerpunten (opsomming)",
      type: "array",
      of: [{ type: "string" }],
      description: "Korte concrete actiepunten die onder het standpunt worden uitgelicht.",
    }),
    defineField({
      name: "quote",
      title: "Citaat (slotzin onderaan het standpunt)",
      type: "string",
      description:
        "Krachtige slotzin (15–25 woorden, zonder aanhalingstekens) voor het citaatblok onderaan.",
    }),
    defineField({
      name: "volgorde",
      title: "Volgorde",
      type: "number",
      description: "Bepaalt de positie in het raster op de homepage en op de standpuntenpagina (1 t/m 11).",
      initialValue: 1,
      validation: (rule) => rule.required().integer().min(1),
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
