import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProcessJourney } from "@/components/process/process-journey";
import { ContactBand } from "@/components/sections/contact-band";
import { PageHeader } from "@/components/ui/page-header";
import { chicoryProcess } from "@/content/chicory-process";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { href } from "@/i18n/routing";
import { getListedProducts } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/process">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return pageMetadata({
    locale: lang,
    path: "/process",
    title: dict.meta.process.title,
    description: dict.meta.process.description,
  });
}

export default async function ProcessPage({ params }: PageProps<"/[lang]/process">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const [dict, products] = await Promise.all([getDictionary(lang), getListedProducts(lang)]);
  const t = chicoryProcess[lang];

  return (
    <>
      <PageHeader
        crumbs={[
          { label: dict.nav.home, href: href(lang) },
          { label: dict.nav.process, href: href(lang, "/process") },
        ]}
        crumbsLabel={dict.nav.breadcrumbs}
        eyebrow={t.eyebrow}
        title={t.title}
      >
        <p>{t.intro}</p>
      </PageHeader>

      <ProcessJourney locale={lang} products={products} />
      <ContactBand locale={lang} dict={dict} />
    </>
  );
}
