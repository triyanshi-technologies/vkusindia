import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { showcaseImage } from "@/content/pages";
import { privateLabel } from "@/content/private-label";
import { PrivateLabelForm } from "@/components/forms/private-label-form";
import {
  PrivateLabelHero,
  PrivateLabelPackaging,
  PrivateLabelSteps,
  PrivateLabelWhy,
} from "@/components/private-label/sections";
import { ProductCard, ProductGrid } from "@/components/product/product-card";
import { ContactBand } from "@/components/sections/contact-band";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { href } from "@/i18n/routing";
import { getListedProducts } from "@/lib/content";
import { publicPath } from "@/lib/public-path";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/private-label">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return pageMetadata({
    locale: lang,
    path: "/private-label",
    title: dict.meta.privateLabel.title,
    description: dict.meta.privateLabel.description,
  });
}

export default async function PrivateLabelPage({ params }: PageProps<"/[lang]/private-label">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const [dict, products] = await Promise.all([getDictionary(lang), getListedProducts(lang)]);
  const t = privateLabel[lang];

  return (
    <>
      <PrivateLabelHero
        locale={lang}
        crumbs={[
          { label: dict.nav.home, href: href(lang) },
          { label: dict.nav.privateLabel, href: href(lang, "/private-label") },
        ]}
        crumbsLabel={dict.nav.breadcrumbs}
      />

      {products.length > 0 && (
        <section aria-labelledby="pl-products-title" className="section-y">
          <Container>
            <SectionHeading eyebrow={t.productsEyebrow} title={t.productsTitle} id="pl-products-title">
              <p>{t.productsText}</p>
            </SectionHeading>
            <ProductGrid className="mt-12">
              {products.map((product) => (
                <ProductCard
                  key={product.slug}
                  product={product}
                  href={href(lang, `/products/${product.slug}`)}
                  detailsLabel={dict.common.details}
                  variantsLabel={dict.common.hasVariants}
                />
              ))}
            </ProductGrid>
          </Container>
        </section>
      )}

      <PrivateLabelSteps locale={lang} />
      <PrivateLabelPackaging locale={lang} />
      <PrivateLabelWhy locale={lang} />

      <section aria-labelledby="pl-form-title" className="section-y">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading title={t.formTitle} id="pl-form-title">
              <p>{t.formText}</p>
            </SectionHeading>
            <div className="relative mt-10 hidden aspect-[4/3] overflow-hidden rounded-3xl lg:block">
              <Image
                src={publicPath(showcaseImage.src)}
                unoptimized
                alt={showcaseImage.alt[lang]}
                fill
                sizes="(min-width: 1344px) 520px, 38vw"
                className="object-cover"
              />
            </div>
            <p className="mt-8 font-medium text-ink lg:mt-10">{t.nextTitle}</p>
            <ol className="mt-4 space-y-3">
              {t.nextSteps.map((step, index) => (
                <li key={step} className="flex items-center gap-3 text-muted-strong">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-leaf font-serif text-ink">
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
          <div id="form" className="scroll-mt-28 lg:col-span-7">
            <div className="rounded-[2rem] bg-mist p-6 sm:p-10 lg:p-12">
              <PrivateLabelForm
                locale={lang}
                products={products.map(({ slug, name }) => ({ slug, name }))}
                packaging={t.packaging}
                labels={dict.form}
                extra={t.form}
                privacyHref={href(lang, "/privacy")}
              />
            </div>
          </div>
        </Container>
      </section>

      <ContactBand locale={lang} dict={dict} />
    </>
  );
}
