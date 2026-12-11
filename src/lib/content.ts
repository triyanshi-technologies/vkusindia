import "server-only";

import { toPlainText, type PortableTextBlock } from "@portabletext/react";
import { cacheLife, cacheTag } from "next/cache";

import { categories } from "@/content/categories";
import type {
  CategoryId,
  Certificate,
  CategoryWithProducts,
  CmsImage,
  Product,
  ProductSummary,
  VariantGroup,
} from "@/content/types";
import type { Locale } from "@/i18n/config";
import { sanityClient } from "@/lib/sanity/client";
import { toCmsImage } from "@/lib/sanity/image";
import {
  CERTIFICATES_QUERY,
  PRODUCTS_QUERY,
  type CertificateRow,
  type ProductRow,
} from "@/lib/sanity/queries";

/**
 * Data access layer. Products come from Sanity; categories are fixed site
 * structure in code. Pages read content only through these functions.
 *
 * "Listed" products appear in the menu, home page and catalogue. Unlisted ones
 * (as on the old site) keep a working page that is only reachable by its link.
 */

/** Cache tag refreshed by the Sanity publish webhook (`/api/revalidate`). */
export const PRODUCTS_TAG = "products";
export const CERTIFICATES_TAG = "certificates";

const EXCERPT_LENGTH = 160;
const categoryById = new Map(categories.map((c) => [c.id, c]));
/** Always listed first, whatever the Studio order; the rest keep the Studio order. */
const PINNED_SLUG = "instant-chicory-powder";

/** The single Sanity request - cached until a publish webhook invalidates it. */
async function fetchProducts(): Promise<ProductRow[]> {
  "use cache";
  cacheLife("max");
  cacheTag(PRODUCTS_TAG);

  const rows = await sanityClient.fetch<ProductRow[]>(PRODUCTS_QUERY);
  // Ignore documents whose category isn't one the site knows about.
  return rows
    .filter((row) => categoryById.has(row.category))
    .sort((a, b) => Number(b.slug === PINNED_SLUG) - Number(a.slug === PINNED_SLUG));
}

async function fetchCertificates(): Promise<CertificateRow[]> {
  "use cache";
  cacheLife("max");
  cacheTag(CERTIFICATES_TAG);

  return sanityClient.fetch<CertificateRow[]>(CERTIFICATES_QUERY);
}

/** Sanity serves any trailing file name, so the tab and saved file read e.g. "Certificate-of-Incorporation.pdf". */
function pdfUrl(row: CertificateRow): string {
  const name = row.title.en.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "certificate";
  return `${row.pdf}/${name}.pdf`;
}

export async function getCertificates(locale: Locale): Promise<Certificate[]> {
  // Sanity dates are plain YYYY-MM-DD; UTC keeps the day from shifting by time zone.
  const date = new Intl.DateTimeFormat(locale === "en" ? "en-GB" : locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  return (await fetchCertificates()).map((row) => ({
    id: row._id,
    title: row.title[locale],
    description: row.description?.[locale]?.trim() || undefined,
    issuer: row.issuer?.trim() || undefined,
    number: row.number?.trim() || undefined,
    issuedAt: row.issuedAt ? date.format(new Date(row.issuedAt)) : undefined,
    logo: row.logo ? toCmsImage(row.logo) : undefined,
    pdf: pdfUrl(row),
  }));
}

async function fetchListed(): Promise<ProductRow[]> {
  return (await fetchProducts()).filter((row) => row.listed);
}

function toSummary(row: ProductRow, locale: Locale): ProductSummary {
  return {
    slug: row.slug,
    category: row.category,
    categoryName: categoryById.get(row.category)?.name[locale] ?? "",
    name: row.name[locale],
    image: toCmsImage(row.images[0]!),
    processRoute: row.processRoute ?? null,
    hasVariants: toVariants(row, locale).length > 0,
  };
}

/** Variant groups in one language; untranslated names/options are skipped, single-option groups dropped. */
function toVariants(row: ProductRow, locale: Locale): VariantGroup[] {
  return (row.variants ?? []).flatMap((group) => {
    const name = group.name?.[locale]?.trim();
    const options = (group.options ?? []).flatMap((o) => o[locale]?.trim() || []);
    return name && options.length > 1 ? [{ name, options }] : [];
  });
}

/** First sentences of the description as plain text, cut at a word boundary. */
function toExcerpt(blocks: PortableTextBlock[]): string {
  const text = toPlainText(blocks).replace(/\s+/g, " ").trim();
  if (text.length <= EXCERPT_LENGTH) return text;
  return `${text.slice(0, text.lastIndexOf(" ", EXCERPT_LENGTH)).replace(/[,.;:-]+$/, "")}…`;
}

export async function getCategoriesWithProducts(locale: Locale): Promise<CategoryWithProducts[]> {
  const rows = await fetchListed();
  return categories.map((category) => ({
    id: category.id,
    name: category.name[locale],
    description: category.description[locale],
    image: category.image,
    products: rows.filter((r) => r.category === category.id).map((r) => toSummary(r, locale)),
  }));
}

export async function getListedProducts(locale: Locale): Promise<ProductSummary[]> {
  return (await fetchListed()).map((r) => toSummary(r, locale));
}

/** Any product, listed or not - unlisted pages stay reachable by direct link. */
export async function getProduct(locale: Locale, slug: string): Promise<Product | null> {
  const row = (await fetchProducts()).find((r) => r.slug === slug);
  if (!row) return null;

  const description = row.description?.[locale] ?? [];
  return {
    ...toSummary(row, locale),
    images: row.images.map(toCmsImage),
    description,
    excerpt: toExcerpt(description) || row.name[locale],
    // Rows missing a translation are skipped rather than shown half-empty.
    specifications: (row.specifications ?? []).flatMap((spec) => {
      const label = spec.label?.[locale]?.trim();
      const value = spec.value?.[locale]?.trim();
      return label && value ? [{ label, value }] : [];
    }),
    variants: toVariants(row, locale),
  };
}

export async function getRelatedProducts(
  locale: Locale,
  category: CategoryId,
  excludeSlug: string,
  limit = 4,
): Promise<ProductSummary[]> {
  return (await fetchListed())
    .filter((r) => r.category === category && r.slug !== excludeSlug)
    .slice(0, limit)
    .map((r) => toSummary(r, locale));
}

/** Every product page (listed and unlisted) - for static params and the sitemap. */
export async function getProductSlugs(): Promise<string[]> {
  return (await fetchProducts()).map((r) => r.slug);
}

/** Up to `limit` photos of listed products, taken round-robin so each product shows first. */
export async function getProductPhotos(
  locale: Locale,
  limit: number,
): Promise<{ image: CmsImage; alt: string }[]> {
  const rows = await fetchListed();
  const longest = Math.max(0, ...rows.map((r) => r.images.length));
  return Array.from({ length: longest }, (_, i) =>
    rows.flatMap((r) => (r.images[i] ? [{ image: toCmsImage(r.images[i]), alt: r.name[locale] }] : [])),
  )
    .flat()
    .slice(0, limit);
}
