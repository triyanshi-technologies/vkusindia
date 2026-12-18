import { defineField, defineType } from "sanity";

/** Badge options; the site shows each in RU/EN (labels live in the site dictionaries). */
const CATEGORIES = [
  { title: "Registration", value: "registration" },
  { title: "Tax", value: "tax" },
  { title: "Food safety", value: "food-safety" },
  { title: "Quality management", value: "quality" },
  { title: "Export", value: "export" },
  { title: "Organic", value: "organic" },
  { title: "Halal", value: "halal" },
];

/** A certificate card on the /certifications page; the required PDF opens in a new tab. */
export const certificate = defineType({
  name: "certificate",
  title: "Certificate",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "localeString",
      description: "Short name, e.g. FSSAI, ISO 22000, APEDA.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Badge",
      type: "string",
      description: "Shown next to the title. Optional.",
      options: { list: CATEGORIES, layout: "dropdown" },
    }),
    defineField({
      name: "description",
      title: "Short description",
      type: "localeText",
      description: "One or two sentences on the card (up to ~200 characters). Optional.",
    }),
    defineField({
      name: "issuer",
      title: "Issued by (full name)",
      type: "localeString",
      description: "e.g. Food Safety and Standards Authority of India. Optional.",
    }),
    defineField({
      name: "number",
      title: "Certificate number",
      type: "string",
      description: "Optional.",
    }),
    defineField({
      name: "markets",
      title: "Markets",
      type: "localeString",
      description: "e.g. India - mandatory food-safety licence. Optional.",
    }),
    defineField({
      name: "logo",
      title: "Issuer logo",
      type: "image",
      description: "Shown on the card. Optional - a shield icon is shown when empty.",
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
