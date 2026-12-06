import { defineField, defineType } from "sanity";

export const nieuwsberichtType = defineType({
  name: "nieuwsbericht",
  title: "Nieuwsbericht",
  type: "document",
  groups: [
    { name: "inhoud", title: "Artikel & Tekst", default: true },
    { name: "media", title: "Foto & Publicatiegegevens" },
    { name: "engels", title: "Engels (automatisch)" },
  ],
  fields: [
    defineField({
      name: "titel",
      title: "Titel",
      type: "string",
      group: "inhoud",
      description: "Een heldere, pakkende kop voor het nieuwsbericht.",
      validation: (rule) => rule.required().min(5).max(140),
    }),
    defineField({
      name: "slug",
      title: "URL-adres (slug)",
      type: "slug",
      group: "media",
      description: "Klik op 'Generate' om automatisch een nette URL aan te maken.",
      options: {
        source: "titel",
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "datum",
      title: "Publicatiedatum",
      type: "date",
      group: "media",
      initialValue: () => new Date().toISOString().split("T")[0],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "categorie",
      title: "Categorie-tag",
      type: "string",
      group: "media",
      options: {
        list: [
          { title: "Wonen", value: "Wonen" },
          { title: "Veiligheid", value: "Veiligheid" },
          { title: "Verkeer", value: "Verkeer" },
          { title: "Economie", value: "Economie" },
          { title: "Groen & Erfgoed", value: "Groen & Erfgoed" },
          { title: "Zorg", value: "Zorg" },
          { title: "Jeugd & Sport", value: "Jeugd & Sport" },
          { title: "Duurzaamheid", value: "Duurzaamheid" },
          { title: "Bestuur", value: "Bestuur" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "afbeelding",
      title: "Uitgelichte afbeelding",
      type: "image",
      group: "media",
      description: "Aanbevolen volgens huisstijl: 16:10 of 16:9, WebP of JPG onder 400 KB.",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alternatieve tekst (voor toegankelijkheid)",
          type: "string",
          description: "Beschrijf kort wat er op de foto te zien is.",
        }),
      ],
    }),
    defineField({
      name: "samenvatting",
      title: "Korte samenvatting",
      type: "text",
      rows: 3,
      group: "inhoud",
      description: "Wordt getoond op de overzichtspagina en in zoekresultaten.",
      validation: (rule) => rule.required().max(260),
    }),
    defineField({
      name: "inhoud",
      title: "Volledige inhoud",
      type: "array",
      group: "inhoud",
      description:
        "Gebruik tussenkopjes (H2/H3), opsommingen, citaten, links en eventueel extra foto's in het artikel.",
      of: [
        {
          type: "block",
          styles: [
            { title: "Normaal", value: "normal" },
            { title: "Tussenkop (H2)", value: "h2" },
            { title: "Subkop (H3)", value: "h3" },
            { title: "Citaat", value: "blockquote" },
          ],
          marks: {
            decorators: [
              { title: "Vet", value: "strong" },
              { title: "Cursief", value: "em" },
            ],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "Link",
                fields: [
                  {
                    name: "href",
                    type: "url",
                    title: "URL",
                    validation: (rule) =>
                      rule.uri({
                        allowRelative: true,
                        scheme: ["http", "https", "mailto", "tel"],
                      }),
                  },
                ],
              },
            ],
          },
        },
        {
          type: "image",
          title: "Afbeelding in artikel",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Alternatieve tekst",
              type: "string",
              description: "Beschrijf kort wat er op de foto staat.",
            }),
            defineField({
              name: "bijschrift",
              title: "Bijschrift (optioneel)",
              type: "string",
            }),
          ],
        },
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "auteur",
      title: "Auteur (optioneel)",
      type: "string",
      group: "media",
      initialValue: "Fractie Democratisch Zaanstad",
    }),
    defineField({
      name: "titel_en",
      title: "Title (EN)",
      type: "string",
      group: "engels",
    }),
    defineField({
      name: "samenvatting_en",
      title: "Summary (EN)",
      type: "text",
      rows: 3,
      group: "engels",
    }),
    defineField({
      name: "afbeeldingAlt_en",
      title: "Featured image alt text (EN)",
      type: "string",
      group: "engels",
    }),
    defineField({
      name: "inhoud_en",
      title: "Full content (EN)",
      type: "array",
      group: "engels",
      of: [
        {
          type: "block",
          styles: [
            { title: "Normaal", value: "normal" },
            { title: "Tussenkop (H2)", value: "h2" },
            { title: "Subkop (H3)", value: "h3" },
            { title: "Citaat", value: "blockquote" },
          ],
          marks: {
            decorators: [
              { title: "Vet", value: "strong" },
              { title: "Cursief", value: "em" },
            ],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "Link",
                fields: [
                  {
                    name: "href",
                    type: "url",
                    title: "URL",
                    validation: (rule) =>
                      rule.uri({
                        allowRelative: true,
                        scheme: ["http", "https", "mailto", "tel"],
                      }),
                  },
                ],
              },
            ],
          },
        },
        {
          type: "image",
          title: "Image in article",
          options: { hotspot: true },
          fields: [
            defineField({ name: "alt", title: "Alt text (EN)", type: "string" }),
            defineField({ name: "bijschrift", title: "Caption (EN)", type: "string" }),
          ],
        },
      ],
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
      title: "Datum (nieuwste eerst)",
      name: "datumDesc",
      by: [{ field: "datum", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      title: "titel",
      subtitle: "categorie",
      media: "afbeelding",
    },
  },
});
