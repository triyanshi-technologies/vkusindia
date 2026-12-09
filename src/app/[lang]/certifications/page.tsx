import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ContactBand } from "@/components/sections/contact-band";
import { CmsImage } from "@/components/ui/cms-image";
import { Container } from "@/components/ui/container";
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
                  // The link stretches over the whole card; the card shows its hover and focus state.
                  className="group relative flex flex-col rounded-3xl border border-line bg-paper p-6 transition duration-300 hover:-translate-y-0.5 hover:border-leaf hover:shadow-[0_18px_40px_-24px_rgb(0_0_0/0.25)] has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-olive motion-reduce:hover:translate-y-0 sm:p-7"
                >
                  <div className="flex items-center gap-3">
                    <div className="relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-xl bg-mist text-xl text-olive">
                      {certificate.logo ? (
                        <CmsImage image={certificate.logo} alt="" fill sizes="40px" className="object-contain p-1.5" />
                      ) : (
                        <IconCertificate />
                      )}
                    </div>
                    {certificate.issuer && (
                      <p className="text-xs leading-snug font-medium tracking-[0.08em] text-muted-strong uppercase">
                        <span className="sr-only">{t.issuer}: </span>
                        {certificate.issuer}
                      </p>
                    )}
                  </div>

                  <h2 className="mt-5 font-serif text-2xl leading-tight text-ink">{certificate.title}</h2>
                  {certificate.description && (
                    <p className="mt-2 text-[0.9375rem] text-muted-strong">{certificate.description}</p>
                  )}

                  {(certificate.number || certificate.issuedAt) && (
                    <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 rounded-2xl bg-mist px-4 py-3.5 text-sm">
                      {certificate.number && (
                        <>
                          <dt className="text-xs leading-5 tracking-[0.08em] text-muted uppercase">{t.number}</dt>
                          <dd className="font-medium break-words text-ink tabular-nums">{certificate.number}</dd>
                        </>
                      )}
                      {certificate.issuedAt && (
                        <>
                          <dt className="text-xs leading-5 tracking-[0.08em] text-muted uppercase">{t.issuedAt}</dt>
                          <dd className="font-medium text-ink">{certificate.issuedAt}</dd>
                        </>
                      )}
                    </dl>
                  )}

                  {/* Grows so footers line up across a row, never less than 1.5rem. */}
                  <div aria-hidden="true" className="min-h-6 flex-1" />
                  <div className="flex items-center justify-between gap-4 border-t border-line pt-4">
                    <a
                      href={certificate.pdf}
                      target="_blank"
                      rel="noopener"
                      type="application/pdf"
                      className="inline-flex items-center gap-2 text-[0.9375rem] font-medium text-olive outline-none after:absolute after:inset-0 after:rounded-3xl group-hover:text-ink"
                    >
                      {t.view}
                      <span className="sr-only"> - {certificate.title} {t.opensInNewTab}</span>
                      <IconArrowUpRight
                        className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                    <span aria-hidden="true" className="rounded-full bg-mist px-2.5 py-1 text-[0.6875rem] font-semibold tracking-[0.1em] text-muted-strong">
                      PDF
                    </span>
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
