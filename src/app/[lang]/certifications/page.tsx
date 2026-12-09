import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ContactBand } from "@/components/sections/contact-band";
import { CmsImage } from "@/components/ui/cms-image";
import { Container } from "@/components/ui/container";
import { buttonClass } from "@/components/ui/button";
import { IconArrowUpRight, IconCertificate } from "@/components/ui/icons";
import { PageHeader } from "@/components/ui/page-header";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { href } from "@/i18n/routing";
import { getCertificates } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/certifications">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return pageMetadata({
    locale: lang,
    path: "/certifications",
    title: dict.meta.certifications.title,
    description: dict.meta.certifications.description,
  });
}

export default async function CertificationsPage({ params }: PageProps<"/[lang]/certifications">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const [dict, certificates] = await Promise.all([getDictionary(lang), getCertificates(lang)]);
  const t = dict.certifications;

  return (
    <>
      <PageHeader
        crumbs={[
          { label: dict.nav.home, href: href(lang) },
          { label: dict.nav.certifications, href: href(lang, "/certifications") },
        ]}
        crumbsLabel={dict.nav.breadcrumbs}
        eyebrow={t.eyebrow}
        title={t.title}
      >
        <p>{t.intro}</p>
      </PageHeader>

      <section className="section-y">
        <Container>
          {certificates.length === 0 ? (
            <p className="py-10 text-center text-lg text-muted-strong">{t.empty}</p>
          ) : (
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {certificates.map((certificate) => (
                <li
                  key={certificate.id}
                  className="flex flex-col rounded-3xl border border-line bg-paper p-6 transition-colors duration-300 hover:border-leaf sm:p-7"
                >
                  <div className="relative grid size-16 place-items-center overflow-hidden rounded-2xl bg-mist text-3xl text-olive">
                    {certificate.logo ? (
                      <CmsImage image={certificate.logo} alt="" fill sizes="64px" className="object-contain p-2" />
                    ) : (
                      <IconCertificate />
                    )}
                  </div>
                  <h2 className="mt-6 font-serif text-2xl leading-tight text-ink">{certificate.title}</h2>
                  {(certificate.issuer || certificate.number || certificate.issuedAt) && (
                    <dl className="mt-3 space-y-1 text-sm">
                      {certificate.issuer && (
                        <div className="flex gap-2">
                          <dt className="text-muted">{t.issuer}</dt>
                          <dd className="text-ink">{certificate.issuer}</dd>
                        </div>
                      )}
                      {certificate.number && (
                        <div className="flex gap-2">
                          <dt className="text-muted">{t.number}</dt>
                          <dd className="text-ink tabular-nums">{certificate.number}</dd>
                        </div>
                      )}
                      {certificate.issuedAt && (
                        <div className="flex gap-2">
                          <dt className="text-muted">{t.issuedAt}</dt>
                          <dd className="text-ink">{certificate.issuedAt}</dd>
                        </div>
                      )}
                    </dl>
                  )}
                  {certificate.description && (
                    <p className="mt-3 text-[0.9375rem] text-muted-strong">{certificate.description}</p>
                  )}
                  {/* Pinned to the bottom so buttons line up across a row. */}
                  <div className="mt-auto pt-6">
                    <a
                      href={certificate.pdf}
                      target="_blank"
                      rel="noopener"
                      type="application/pdf"
                      className={buttonClass({ variant: "outline" })}
                    >
                      {t.view}
                      <span className="sr-only"> - {certificate.title} {t.opensInNewTab}</span>
                      <IconArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Container>
      </section>

      <ContactBand locale={lang} dict={dict} />
    </>
  );
}
