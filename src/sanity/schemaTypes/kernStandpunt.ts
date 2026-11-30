import { defineField, defineType } from "sanity";

export const kernStandpuntType = defineType({
  name: "kernStandpunt",
  title: "Standpunt per plaats",
  type: "document",
  fields: [
    defineField({
      name: "wijk",
      title: "Naam van de plaats",
      type: "string",
      description:
        "Bijvoorbeeld: Assendelft, Koog aan de Zaan, Krommenie, Westzaan, Wormerveer, Zaandam of Zaandijk.",
      validation: (rule) => rule.required().min(2).max(80),
    }),
    defineField({
      name: "slug",
      title: "URL-sleutel (slug)",
      type: "slug",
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
      description: "Korte inleiding over wat Democratisch Zaanstad belangrijk vindt voor deze plaats.",
      validation: (rule) => rule.required().min(10).max(400),
    }),
    defineField({
      name: "speerpunten",
      title: "Speerpunten (vinkjeslijst)",
      type: "array",
      of: [{ type: "string" }],
      description: "Concrete speerpunten voor deze kern.",
      validation: (rule) => rule.required().min(1),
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
