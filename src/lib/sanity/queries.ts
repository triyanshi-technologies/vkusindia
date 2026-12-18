import type { PortableTextBlock } from "@portabletext/react";

import type { CategoryId, Localized, ProcessRoute } from "@/content/types";

/**
 * All products in one request (a few dozen small documents): every page derives
 * what it needs from this single cached result, so there is one cache entry to refresh.
 */
export const PRODUCTS_QUERY = /* groq */ `
  *[_type == "product" && defined(slug.current) && count(images[defined(asset)]) > 0]
    | order(orderRank asc, name.ru asc) {
      "slug": slug.current,
      category,
      "listed": listed != false,
      name,
      "images": images[defined(asset)] {
        asset,
        crop,
        hotspot,
        "dimensions": asset->metadata.dimensions { width, height },
        "lqip": asset->metadata.lqip
      },
      description,
      "specifications": specifications[] { label, value },
      "variants": variants[] { name, options },
      processRoute
    }
`;

/** Certificates with a PDF, in display order. */
export const CERTIFICATES_QUERY = /* groq */ `
  *[_type == "certificate" && defined(file.asset)] | order(orderRank asc, _createdAt asc) {
    _id,
    title,
    category,
    description,
    issuer,
    markets,
    number,
    "logo": select(defined(logo.asset) => logo {
      asset,
      crop,
      hotspot,
      "dimensions": asset->metadata.dimensions { width, height },
      "lqip": asset->metadata.lqip
    }),
    "pdf": file.asset->url
  }
`;

export interface CertificateRow {
  _id: string;
  title: Localized;
  category: string | null;
  description: Partial<Localized> | null;
  /** Older documents hold one plain string from before the field became RU/EN. */
  issuer: Partial<Localized> | string | null;
  markets: Partial<Localized> | null;
  number: string | null;
  logo: SanityImageField | null;
  pdf: string;
}

export interface SanityImageField {
  asset: { _ref: string };
  crop?: { top: number; bottom: number; left: number; right: number };
  hotspot?: { x: number; y: number; width: number; height: number };
  dimensions: { width: number; height: number };
  lqip?: string;
}

export interface ProductRow {
  slug: string;
  category: CategoryId;
  listed: boolean;
  name: Localized;
  images: SanityImageField[];
  description: Partial<Localized<PortableTextBlock[] | null>> | null;
  specifications: { label?: Partial<Localized>; value?: Partial<Localized> }[] | null;
  variants: { name?: Partial<Localized>; options?: Partial<Localized>[] | null }[] | null;
  processRoute: ProcessRoute | null;
}
