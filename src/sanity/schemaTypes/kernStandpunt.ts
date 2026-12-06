import { defineField, defineType } from "sanity";

export const kernStandpuntType = defineType({
  name: "kernStandpunt",
  title: "Standpunt per plaats",
  type: "document",
  groups: [
    { name: "nederlands", title: "Nederlands", default: true },
    { name: "engels", title: "Engels (automatisch)" },
  ],
  fields: [
    defineField({
      name: "wijk",
      title: "Naam van de plaats",
      type: "string",
      group: "nederlands",
      description:
        "Bijvoorbeeld: Assendelft, Koog aan de Zaan, Krommenie, Westzaan, Wormerveer, Zaandam of Zaandijk.",
      validation: (rule) => rule.required().min(2).max(80),
    }),
    defineField({
      name: "slug",
      title: "URL-sleutel (slug)",
      type: "slug",
      group: "nederlands",
      description: "Klik op 'Generate' om automatisch een nette sleutel aan te maken.",
      options: {
        source: "wijk",
        maxLength: 64,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "samenvatting",
      title: "Samenvatting",
      type: "text",
      rows: 3,
      group: "nederlands",
      description: "Korte inleiding over wat Democratisch Zaanstad belangrijk vindt voor deze plaats.",
      validation: (rule) => rule.required().min(10).max(400),
    }),
    defineField({
      name: "speerpunten",
      title: "Speerpunten (vinkjeslijst)",
      type: "array",
      group: "nederlands",
      of: [{ type: "string" }],
      description: "Concrete speerpunten voor deze kern.",
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "samenvatting_en",
      title: "Summary (EN)",
      type: "text",
      rows: 3,
      group: "engels",
    }),
    defineField({
      name: "speerpunten_en",
      title: "Local priorities (EN)",
      type: "array",
      group: "engels",
      of: [{ type: "string" }],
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
      title: "Alfabetisch (A–Z)",
      name: "wijkAsc",
      by: [{ field: "wijk", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "wijk",
      subtitle: "samenvatting",
    },
  },
});
