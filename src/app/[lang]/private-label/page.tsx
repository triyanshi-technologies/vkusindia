import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PACKAGING_IDS, privateLabel } from "@/content/private-label";
import { PrivateLabelForm } from "@/components/forms/private-label-form";
import { ProcessSteps } from "@/components/home/process-steps";
import { ProductCard, ProductGrid } from "@/components/product/product-card";
import { ContactBand } from "@/components/sections/contact-band";
import { buttonClass } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { IconArrowRight } from "@/components/ui/icons";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { href } from "@/i18n/routing";
import { getListedProducts } from "@/lib/content";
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
      <PageHeader
        crumbs={[
          { label: dict.nav.home, href: href(lang) },
          { label: dict.nav.privateLabel, href: href(lang, "/private-label") },
        ]}
        crumbsLabel={dict.nav.breadcrumbs}
        eyebrow={t.eyebrow}
        title={t.title}
      >
        <p>{t.intro}</p>
        <Link href="#form" className={buttonClass({ className: "mt-8" })}>
          {t.cta}
          <IconArrowRight className="size-4" />
        </Link>
      </PageHeader>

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

      <ProcessSteps eyebrow={t.stepsEyebrow} title={t.stepsTitle} steps={t.steps} id="pl-steps-title" />

      <section aria-labelledby="pl-packaging-title" className="section-y bg-mist">
        <Container>
          <SectionHeading eyebrow={t.packagingEyebrow} title={t.packagingTitle} id="pl-packaging-title">
            <p>{t.packagingText}</p>
          </SectionHeading>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
            {PACKAGING_IDS.map((id) => (
              <li key={id} className="rounded-3xl bg-paper p-7 lg:p-9">
                <h3 className="font-serif text-[1.375rem] leading-snug text-ink">{t.packaging[id].title}</h3>
                <p className="mt-2 text-muted-strong">{t.packaging[id].text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="pl-why-title" className="section-y bg-surface-dark text-paper">
        <Container>
          <SectionHeading eyebrow={t.whyEyebrow} title={t.whyTitle} id="pl-why-title" tone="dark" />
          <ol className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
            {t.why.map((item, index) => (
              <li key={item.title} className="flex flex-col border-t border-paper/15 pt-6">
                <span className="font-serif text-lg text-leaf tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-serif text-2xl leading-snug">{item.title}</h3>
                <p className="mt-3 text-paper/70">{item.text}</p>
                {item.link && (
                  <Link
                    href={href(lang, item.link.path)}
                    className="mt-auto inline-flex items-center gap-2 pt-5 text-[0.9375rem] font-medium text-leaf transition-colors hover:text-paper"
                  >
                    {item.link.label}
                    <IconArrowRight className="size-4" />
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="pl-form-title" className="section-y">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading title={t.formTitle} id="pl-form-title">
              <p>{t.formText}</p>
            </SectionHeading>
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
