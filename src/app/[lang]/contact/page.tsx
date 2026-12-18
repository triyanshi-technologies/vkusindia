import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ContactForm } from "@/components/forms/contact-form";
import { Container } from "@/components/ui/container";
import { IconMail, IconPin, IconWhatsApp } from "@/components/ui/icons";
import { PageHeader } from "@/components/ui/page-header";
import { company, offices, phoneGroups } from "@/content/company";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { href } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return pageMetadata({
    locale: lang,
    path: "/contact",
    title: dict.meta.contact.title,
    description: dict.meta.contact.description,
  });
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.contact;

  const cardClass = "rounded-3xl border border-line p-6 sm:p-7";
  const labelClass = "text-sm font-medium tracking-[0.14em] text-muted-strong uppercase";
  const linkClass =
    "inline-flex items-center gap-3 text-lg text-ink transition-colors hover:text-olive";

  return (
    <>
      <PageHeader
        crumbs={[
          { label: dict.nav.home, href: href(lang) },
          { label: dict.nav.contact, href: href(lang, "/contact") },
        ]}
        crumbsLabel={dict.nav.breadcrumbs}
        eyebrow={t.eyebrow}
        title={t.title}
      >
        <p>{t.intro}</p>
      </PageHeader>

      <section className="section-y">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-4 lg:col-span-5">
            <div className={cardClass}>
              <h2 className={labelClass}>{dict.common.phone}</h2>
              {phoneGroups.map((group) => (
                <div key={group.country.en} className="mt-4">
                  <p className="font-medium text-ink">{group.country[lang]}</p>
                  <ul className="mt-2 space-y-3">
                    {group.phones.map((phone) => (
                      <li key={phone.href}>
                        <a
                          href={phone.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={linkClass}
                        >
                          <IconWhatsApp className="text-olive" /> {phone.display}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}            </div>

            <div className={cardClass}>
              <h2 className={labelClass}>{dict.common.email}</h2>
              <ul className="mt-4 space-y-3">
                {company.emails.map((email) => (
                  <li key={email}>
                    <a href={`mailto:${email}`} className={linkClass}>
                      <IconMail className="text-olive" /> {email}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className={cardClass}>
              <h2 className={labelClass}>{t.office}</h2>
              <ul className="mt-4 space-y-3">
                {offices.map((office) => (
                  <li key={office.country.en} className="flex items-center gap-3 text-lg text-ink">
                    <IconPin className="shrink-0 text-olive" />
                    {office.place[lang]}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div id="form" className="scroll-mt-28 lg:col-span-7">
            <div className="rounded-[2rem] bg-mist p-6 sm:p-10 lg:sticky lg:top-28 lg:p-12">
              <h2 className="font-serif text-3xl text-ink">{t.formTitle}</h2>
              <div className="mt-8">
                <ContactForm
                  locale={lang}
                  labels={dict.form}
                  privacyHref={href(lang, "/privacy")}
                />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
