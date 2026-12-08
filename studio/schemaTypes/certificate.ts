import { defineField, defineType } from "sanity";

/** A certificate on the /certifications page: card text plus the PDF opened in the on-site viewer. */
export const certificate = defineType({
  name: "certificate",
  title: "Certificate",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "localeString",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Short description",
      type: "localeText",
      description: "One or two sentences on the card. Optional.",
    }),
    defineField({
      name: "issuer",
      title: "Issued by",
      type: "string",
      description: "e.g. FSSAI, APEDA, ISO. Optional.",
    }),
    defineField({
      name: "number",
      title: "Certificate number",
      type: "string",
      description: "Optional.",
    }),
    defineField({
      name: "issuedAt",
      title: "Issue date",
      type: "date",
      description: "Optional.",
      options: { dateFormat: "DD.MM.YYYY" },
    }),
    defineField({
      name: "logo",
      title: "Issuer logo",
      type: "image",
      description: "Shown on the card. Optional - a certificate icon is shown when empty.",
    }),
    defineField({
      name: "file",
      title: "PDF",
      type: "file",
      options: { accept: "application/pdf" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "orderRank",
      title: "Sort order",
      type: "number",
      description: "Lower numbers appear first.",
      initialValue: 100,
    }),
  ],
  orderings: [
    { title: "Sort order", name: "orderRankAsc", by: [{ field: "orderRank", direction: "asc" }] },
  ],
  preview: {
    select: { title: "title.ru", subtitle: "title.en", media: "logo" },
  },
});
