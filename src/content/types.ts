import type { PortableTextBlock } from "@portabletext/react";

import type { Locale } from "@/i18n/config";

/** Every translatable content field is a `Localized` object ({ ru, en }). */
export type Localized<T = string> = Record<Locale, T>;

/** The three categories of the live site. Must match studio/schemaTypes/product.ts. */
export type CategoryId = "chicory" | "rice" | "superfood";

/** Where a product leaves the chicory process. Must match PROCESS_ROUTES in studio/schemaTypes/product.ts. */
export type ProcessRoute = "dried" | "roasted" | "extract";

/** Image shipped with the site in /public (layout imagery, category tiles). */
export interface ImageAsset {
  src: string;
  width: number;
  height: number;
}

/** Image hosted on the Sanity CDN - `url` is the base URL, sized per request by the loader. */
export interface CmsImage {
  url: string;
  width: number;
  height: number;
  /** Tiny base64 preview used as the blur placeholder. */
  lqip?: string;
}

/** A certificate card in one language; the PDF opens in a new browser tab. */
export interface Certificate {
  id: string;
  title: string;
  /** Badge id from the Studio list, e.g. "food-safety". */
  category?: string;
  description?: string;
  issuer?: string;
  markets?: string;
  number?: string;
  logo?: CmsImage;
  pdf: string;
}

/** Categories are fixed site structure, so they live in code; products live in Sanity. */
export interface CategoryDoc {
  id: CategoryId;
  name: Localized;
  description: Localized;
  image: ImageAsset;
}

/* Resolved (single-locale) shapes handed to components. */

export interface Category {
  id: CategoryId;
  name: string;
  description: string;
  image: ImageAsset;
}

export interface ProductSummary {
  slug: string;
  category: CategoryId;
  categoryName: string;
  name: string;
  /** Main photo (first of `images`). */
  image: CmsImage;
  processRoute: ProcessRoute | null;
  hasVariants: boolean;
}

export interface Specification {
  label: string;
  value: string;
}

/** A choice the buyer can make, e.g. Colour: Light / Medium / Dark. */
export interface VariantGroup {
  name: string;
  options: string[];
}

export interface Product extends ProductSummary {
  images: CmsImage[];
  description: PortableTextBlock[];
  /** Plain-text start of the description - used for meta description and structured data. */
  excerpt: string;
  specifications: Specification[];
  variants: VariantGroup[];
}

export interface CategoryWithProducts extends Category {
  products: ProductSummary[];
}
