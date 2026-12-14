import Link from "next/link";

import { faq } from "@/content/faq";
import type { Locale } from "@/i18n/config";
import { href } from "@/i18n/routing";
import { JsonLd } from "@/components/seo/json-ld";
import { buttonArrowClass, buttonClass } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { IconArrowRight } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/section-heading";

import { FaqAccordion } from "./faq-accordion";

export function Faq({ locale, enquireLabel }: { locale: Locale; enquireLabel: string }) {
  const t = faq[locale];
  return (
    <section aria-labelledby="faq-title" className="section-y bg-mist">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          inLanguage: locale,
          mainEntity: t.items.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer ?? item.list?.join(", ") },
          })),
        }}
      />
      {/* Desktop: heading and help box on the left, questions on the right. Mobile: heading, questions, help box. */}
      <Container className="grid gap-10 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-12">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} id="faq-title" className="lg:col-span-4" />
        <FaqAccordion items={t.items} className="lg:col-span-8 lg:row-span-2" />
        <div className="rounded-3xl bg-surface-dark p-6 text-paper sm:p-7 lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <p className="font-serif text-[1.625rem] leading-tight">{t.helpTitle}</p>
          <p className="mt-3 text-paper/70">{t.helpText}</p>
          <Link href={`${href(locale, "/contact")}#form`} className={buttonClass({ variant: "outline", className: "mt-6" })}>
            {enquireLabel}
            <IconArrowRight className={buttonArrowClass} />
          </Link>
        </div>
      </Container>
    </section>
  );
}
