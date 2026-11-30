import { defineField, defineType } from "sanity";

export const faqType = defineType({
  name: "faq",
  title: "Veelgestelde vraag (FAQ)",
  type: "document",
  fields: [
    defineField({
      name: "vraag",
      title: "Vraag",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "antwoord",
      title: "Antwoord",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "volgorde",
      title: "Volgorde",
      type: "number",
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
