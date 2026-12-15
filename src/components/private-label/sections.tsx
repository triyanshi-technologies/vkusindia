import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

import { chicoryProcess, processPhotos, type ProcessChapterId } from "@/content/chicory-process";
import { PACKAGING_IDS, privateLabel } from "@/content/private-label";
import type { Locale } from "@/i18n/config";
import { href } from "@/i18n/routing";
import { publicPath } from "@/lib/public-path";
import { cn } from "@/lib/utils";
import { buttonClass } from "@/components/ui/button";
import { Breadcrumbs, type Crumb } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";
import { IconArrowRight, IconCertificate, IconCheck } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

import { PackArt } from "./pack-art";

const stagger = (index: number) => ({ "--reveal-i": index }) as CSSProperties;

function Photo({ locale, id, sizes, preload }: { locale: Locale; id: ProcessChapterId; sizes: string; preload?: boolean }) {
  const alt = chicoryProcess[locale].chapters.find((chapter) => chapter.id === id)?.imageAlt ?? "";
  return <Image src={publicPath(processPhotos[id])} unoptimized alt={alt} fill sizes={sizes} preload={preload} className="object-cover" />;
}

const HERO_PRODUCT = "/images/private-label/hero-product.webp";
const HERO_PACK = "/images/private-label/hero-pack.webp";

/** Dark page header: copy on the left, three-photo collage (flower, instant powder, plain pack) on the right (below on phones). */
export function PrivateLabelHero({ locale, crumbs, crumbsLabel }: { locale: Locale; crumbs: Crumb[]; crumbsLabel: string }) {
  const t = privateLabel[locale];
  return (
    <header className="overflow-hidden bg-surface-dark">
      <Reveal>
        <Container className="pt-8 pb-14 lg:pt-10 lg:pb-20">
          <Breadcrumbs items={crumbs} label={crumbsLabel} tone="dark" />
          <div className="mt-10 grid items-center gap-12 lg:mt-14 lg:grid-cols-12 lg:gap-10">
            <SectionHeading as="h1" tone="dark" eyebrow={t.eyebrow} title={t.title} className="reveal lg:col-span-6">
              <p>{t.intro}</p>
              <Link href="#form" className={buttonClass({ variant: "outline", className: "mt-8" })}>
                {t.cta}
                <IconArrowRight className="size-4" />
              </Link>
            </SectionHeading>

            <div className="reveal relative mx-auto w-full max-w-xl pb-[20%] [--reveal-x:2rem] [--reveal-y:0] lg:col-span-6 lg:max-w-none" style={stagger(1)}>
              <div className="relative aspect-[4/3] w-[80%] overflow-hidden rounded-3xl">
                <Photo locale={locale} id="field" sizes="(min-width: 1024px) 40vw, 80vw" preload />
              </div>
              <div className="absolute right-0 bottom-0 aspect-square w-[46%] overflow-hidden rounded-3xl ring-[6px] ring-surface-dark">
                <Image src={publicPath(HERO_PRODUCT)} unoptimized alt={t.heroProductAlt} fill sizes="(min-width: 1024px) 24vw, 46vw" className="object-cover" />
              </div>
              <div className="reveal-pop absolute bottom-0 left-[6%] aspect-square w-[36%] overflow-hidden rounded-3xl ring-[6px] ring-surface-dark [--reveal-i:1]">
                <Image src={publicPath(HERO_PACK)} unoptimized alt={t.heroPackAlt} fill sizes="(min-width: 1024px) 19vw, 36vw" className="object-cover" />
              </div>
            </div>
          </div>
        </Container>
      </Reveal>
    </header>
  );
}

/** "From enquiry to dispatch": numbered timeline, one photo per step. */
export function PrivateLabelSteps({ locale }: { locale: Locale }) {
  const t = privateLabel[locale];
  return (
    <section aria-labelledby="pl-steps-title" className="section-y">
      <Reveal>
        <Container>
          <SectionHeading eyebrow={t.stepsEyebrow} title={t.stepsTitle} id="pl-steps-title" className="reveal" />
          <ol className="mt-12 grid gap-x-6 gap-y-10 md:grid-cols-2 xl:grid-cols-4">
            {t.steps.map((step, index) => (
                <li key={step.title} className="reveal group flex flex-col" style={stagger(index)}>
                  <div className="flex items-center gap-3">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-leaf font-serif text-lg text-ink">
                      {index + 1}
                    </span>
                    {index < t.steps.length - 1 && (
                      <span aria-hidden="true" className="hidden h-px flex-1 bg-[repeating-linear-gradient(90deg,var(--color-line)_0_6px,transparent_6px_12px)] xl:block" />
                    )}
                  </div>
                  <div className="relative mt-5 aspect-[4/3] overflow-hidden rounded-3xl bg-mist">
                    <Image
                      src={publicPath(step.photo)}
                      unoptimized
                      alt={step.alt}
                      fill
                      sizes="(min-width: 1344px) 300px, (min-width: 1280px) 22vw, (min-width: 768px) 45vw, 90vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-5 font-serif text-[1.375rem] leading-snug text-ink">{step.title}</h3>
                  <p className="mt-2 text-muted-strong">{step.text}</p>
                </li>
            ))}
          </ol>
        </Container>
      </Reveal>
    </section>
  );
}

/** Packaging formats as illustrated cards. */
export function PrivateLabelPackaging({ locale }: { locale: Locale }) {
  const t = privateLabel[locale];
  return (
    <section aria-labelledby="pl-packaging-title" className="section-y bg-surface-dark">
      <Reveal>
        <Container>
          <SectionHeading eyebrow={t.packagingEyebrow} title={t.packagingTitle} id="pl-packaging-title" tone="dark" className="reveal">
            <p>{t.packagingText}</p>
          </SectionHeading>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
            {PACKAGING_IDS.map((id, index) => (
              <li key={id} className="reveal group flex flex-col overflow-hidden rounded-3xl bg-paper" style={stagger(index)}>
                <div className="flex aspect-[4/3] items-center justify-center bg-[radial-gradient(circle_at_50%_65%,var(--color-mist),var(--color-paper)_72%)] p-5">
                  <PackArt
                    kind={id}
                    label={t.brandLabel}
                    className="transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col border-t border-line p-7 lg:p-8">
                  <h3 className="font-serif text-[1.375rem] leading-snug text-ink">{t.packaging[id].title}</h3>
                  <p className="mt-2 text-muted-strong">{t.packaging[id].text}</p>
                  {t.packagingBadges[id] && (
                    <ul className="mt-auto flex flex-wrap gap-2 pt-5">
                      {t.packagingBadges[id].map((badge) => (
                        <li key={badge} className="rounded-full bg-leaf/25 px-3 py-1 text-sm font-medium text-ink">
                          {badge}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </Reveal>
    </section>
  );
}

const tileClass = "reveal flex min-w-0 flex-col rounded-3xl border border-line bg-paper p-7 lg:p-9";

/** "Why us" as four visual tiles: photo, COA checks, registrations, office route. */
export function PrivateLabelWhy({ locale }: { locale: Locale }) {
  const t = privateLabel[locale];
  const [control, lab, exporter, offices] = t.why;

  // `onPhoto`: the first tile sits on a darkened photo, so it keeps light text.
  const heading = (item: (typeof t.why)[number], index: number, onPhoto = false) => (
    <>
      <span className={cn("font-serif text-lg tabular-nums", onPhoto ? "text-leaf" : "text-olive")}>{String(index + 1).padStart(2, "0")}</span>
      <h3 className={cn("mt-2 font-serif text-2xl leading-snug", onPhoto ? "text-paper" : "text-ink")}>{item.title}</h3>
    </>
  );
  const more = (item: (typeof t.why)[number], onPhoto = false): ReactNode =>
    item.link && (
      <Link
        href={href(locale, item.link.path)}
        className={cn(
          "mt-auto inline-flex items-center gap-2 self-start pt-6 text-[0.9375rem] font-medium transition-colors",
          onPhoto ? "text-leaf hover:text-paper" : "text-olive hover:text-ink",
        )}
      >
        {item.link.label}
        <IconArrowRight className="size-4" />
      </Link>
    );

  return (
    <section aria-labelledby="pl-why-title" className="section-y bg-mist">
      <Reveal>
        <Container>
          <SectionHeading eyebrow={t.whyEyebrow} title={t.whyTitle} id="pl-why-title" className="reveal" />
          <ul className="mt-12 grid gap-4 md:grid-cols-2 md:gap-6">
            {control && (
              <li className="reveal relative flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-3xl p-7 lg:p-9" style={stagger(0)}>
                <Photo locale={locale} id="drying" sizes="(min-width: 768px) 45vw, 90vw" />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/10" />
                <div className="relative flex flex-col">
                  {heading(control, 0, true)}
                  <p className="mt-3 text-paper/80">{control.text}</p>
                  {more(control, true)}
                </div>
              </li>
            )}

            {lab && (
              <li className={tileClass} style={stagger(1)}>
                {heading(lab, 1)}
                <p className="mt-3 text-muted-strong">{lab.text}</p>
                <ul aria-hidden="true" className="mt-6 flex flex-wrap gap-2.5">
                  <li className="rounded-full bg-leaf px-4 py-2 text-sm font-semibold text-ink">COA</li>
                  {t.coaChecks.map((check) => (
                    <li key={check} className="flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-ink">
                      <IconCheck className="size-4 text-olive" />
                      {check}
                    </li>
                  ))}
                </ul>
              </li>
            )}

            {exporter && (
              <li className={tileClass} style={stagger(0)}>
                {heading(exporter, 2)}
                <p className="mt-3 text-muted-strong">{exporter.text}</p>
                <ul aria-hidden="true" className="mt-6 grid grid-cols-2 gap-3">
                  {t.registrations.map((code) => (
                    <li key={code} className="flex items-center gap-3 rounded-2xl bg-mist px-4 py-3.5">
                      <IconCertificate className="size-5 shrink-0 text-olive" />
                      <span className="font-serif text-lg leading-tight text-ink">{code}</span>
                    </li>
                  ))}
                </ul>
                {more(exporter)}
              </li>
            )}

            {offices && (
              <li className={tileClass} style={stagger(1)}>
                {heading(offices, 3)}
                <p className="mt-3 text-muted-strong">{offices.text}</p>
                <div aria-hidden="true" className="mt-8 flex items-center gap-3">
                  {t.offices.map((office, index) => (
                    <div key={office.city} className={index ? "order-3 text-right" : "order-1"}>
                      <span className="mb-2 inline-block size-3 rounded-full bg-leaf ring-4 ring-leaf/25" />
                      <p className="font-serif text-xl leading-tight text-ink">{office.city}</p>
                      <p className="text-sm text-muted-strong">{office.country}</p>
                    </div>
                  ))}
                  <svg viewBox="0 0 200 60" preserveAspectRatio="none" className="order-2 h-14 w-0 flex-1">
                    <path
                      d="M4 54Q100-14 196 54"
                      fill="none"
                      stroke="var(--color-leaf)"
                      strokeWidth="2"
                      strokeDasharray="6 6"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                </div>
                {more(offices)}
              </li>
            )}
          </ul>
        </Container>
      </Reveal>
    </section>
  );
}
