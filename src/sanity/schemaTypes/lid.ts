import { defineField, defineType } from "sanity";

export const lidType = defineType({
  name: "lid",
  title: "Lid (Fractie & Bestuur)",
  type: "document",
  fields: [
    defineField({
      name: "naam",
      title: "Volledige naam",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "URL-slug",
      type: "slug",
      options: { source: "naam", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "portretfoto",
      title: "Portretfoto",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "functielabels",
      title: "Functielabels",
      type: "array",
      of: [{ type: "string" }],
      options: {
        list: [
          { title: "Bestuur", value: "Bestuur" },
          { title: "Lijsttrekker", value: "Lijsttrekker" },
          { title: "Fractievoorzitter", value: "Fractievoorzitter" },
          { title: "Raadslid", value: "Raadslid" },
          { title: "Duoraadslid", value: "Duoraadslid" },
          { title: "Fractiemedewerker", value: "Fractiemedewerker" },
          { title: "Steunfractielid", value: "Steunfractielid" },
          { title: "Wethouderskandidaat", value: "Wethouderskandidaat" },
        ],
      },
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "portefeuille",
      title: "Portefeuille / aandachtsgebieden",
      type: "string",
      description: "Bijvoorbeeld: Wonen, Verkeer & Bereikbaarheid.",
    }),
    defineField({
      name: "woonplaats",
      title: "Woonplaats / wijk in Zaanstad",
      type: "string",
    }),
    defineField({
      name: "email",
      title: "E-mailadres",
      type: "string",
      validation: (rule) => rule.email(),
    }),
    defineField({
      name: "socials",
      title: "Social media links",
      type: "object",
      fields: [
        defineField({ name: "linkedin", title: "LinkedIn URL", type: "url" }),
        defineField({ name: "x", title: "X (Twitter) URL", type: "url" }),
        defineField({ name: "facebook", title: "Facebook URL", type: "url" }),
        defineField({ name: "instagram", title: "Instagram URL", type: "url" }),
      ],
    }),
    defineField({
      name: "quote",
      title: "Persoonlijke uitspraak / motto (optioneel)",
      type: "string",
    }),
    defineField({
      name: "biografie",
      title: "Biografie / persoonlijk verhaal",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "volgorde",
      title: "Volgorde in overzicht",
      type: "number",
      initialValue: 10,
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
      title: "naam",
      subtitle: "portefeuille",
      media: "portretfoto",
    },
  },
});
