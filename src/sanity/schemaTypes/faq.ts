import { defineField, defineType } from "sanity";

export const faqType = defineType({
  name: "faq",
  title: "Veelgestelde vraag (FAQ)",
  type: "document",
  groups: [
    { name: "nederlands", title: "Nederlands", default: true },
    { name: "engels", title: "Engels (automatisch)" },
  ],
  fields: [
    defineField({
      name: "vraag",
      title: "Vraag",
      type: "string",
      group: "nederlands",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "antwoord",
      title: "Antwoord",
      type: "text",
      rows: 4,
      group: "nederlands",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "volgorde",
      title: "Volgorde",
      type: "number",
      group: "nederlands",
      initialValue: 1,
      validation: (rule) => rule.required().integer().min(1),
    }),
    defineField({
      name: "vraag_en",
      title: "Question (EN)",
      type: "string",
      group: "engels",
    }),
    defineField({
      name: "antwoord_en",
      title: "Answer (EN)",
      type: "text",
      rows: 4,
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
      title: "vraag",
      volgorde: "volgorde",
    },
    prepare({ title, volgorde }) {
      return {
        title: `${volgorde ?? "-"}. ${title}`,
      };
    },
  },
});
