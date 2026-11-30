import { defineField, defineType } from "sanity";

export const lidType = defineType({
  name: "lid",
  title: "Lid (Fractie & Bestuur)",
  type: "document",
  groups: [
    { name: "profiel", title: "Profiel & Foto", default: true },
    { name: "verhaal", title: "Persoonlijk verhaal" },
    { name: "contact", title: "Contact & Socials" },
  ],
  fields: [
    defineField({
      name: "naam",
      title: "Volledige naam",
      type: "string",
      group: "profiel",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "URL-slug",
      type: "slug",
      group: "profiel",
      options: { source: "naam", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "portretfoto",
      title: "Portretfoto",
      type: "image",
      group: "profiel",
      description: "Aanbevolen volgens huisstijl: staand 3:4 (600×800 px), WebP/JPG onder 400 KB.",
      options: { hotspot: true },
    }),
    defineField({
      name: "functielabels",
      title: "Functielabels",
      type: "array",
      group: "profiel",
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
      group: "profiel",
      description: "Bijvoorbeeld: Wonen, Verkeer & Bereikbaarheid.",
    }),
    defineField({
      name: "woonplaats",
      title: "Woonplaats / wijk in Zaanstad",
      type: "string",
      group: "profiel",
    }),
    defineField({
      name: "email",
      title: "E-mailadres",
      type: "string",
      group: "contact",
      validation: (rule) => rule.email(),
    }),
    defineField({
      name: "socials",
      title: "Social media links",
      type: "object",
      group: "contact",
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
      group: "verhaal",
    }),
    defineField({
      name: "biografie",
      title: "Biografie / persoonlijk verhaal",
      type: "array",
      group: "verhaal",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "volgorde",
      title: "Volgorde in overzicht",
      type: "number",
      group: "profiel",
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
