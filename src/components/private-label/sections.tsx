import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

import { chicoryProcess, processPhotos, type ProcessChapterId } from "@/content/chicory-process";
import { privateLabel, type PackCardId } from "@/content/private-label";
import type { Locale } from "@/i18n/config";
import { href } from "@/i18n/routing";
import { publicPath } from "@/lib/public-path";
import { cn } from "@/lib/utils";
import { buttonArrowClass, buttonClass } from "@/components/ui/button";
import { Breadcrumbs, type Crumb } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";
import { IconArrowRight, IconCertificate, IconCheck } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";


const stagger = (index: number) => ({ "--reveal-i": index }) as CSSProperties;

function Photo({ locale, id, sizes, preload }: { locale: Locale; id: ProcessChapterId; sizes: string; preload?: boolean }) {
  const alt = chicoryProcess[locale].chapters.find((chapter) => chapter.id === id)?.imageAlt ?? "";
  return <Image src={publicPath(processPhotos[id])} unoptimized alt={alt} fill sizes={sizes} preload={preload} className="object-cover" />;
}

const HERO_PRODUCT = "/images/private-label/hero-product.webp";
const HERO_PACK = "/images/private-label/hero-pack.webp";
const HERO_RANGE = "/images/private-label/field.webp";

/** Dark page header: copy on the left, three-photo collage of branded packs on the right (below on phones). */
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

            {/* Three square photos, no overlap: the packs span two columns and two rows, the others stack beside them. */}
            <div className="reveal mx-auto grid w-full max-w-xl grid-cols-3 gap-3 [--reveal-x:2rem] [--reveal-y:0] sm:gap-4 lg:col-span-6 lg:max-w-none" style={stagger(1)}>
              <div className="relative col-span-2 row-span-2 overflow-hidden rounded-3xl">
                <Image src={publicPath(HERO_RANGE)} unoptimized alt={t.heroRangeAlt} fill sizes="(min-width: 1024px) 31vw, 62vw" preload className="object-cover" />
              </div>
              <div className="reveal-pop relative aspect-square overflow-hidden rounded-2xl sm:rounded-3xl [--reveal-i:1]">
                <Image src={publicPath(HERO_PACK)} unoptimized alt={t.heroPackAlt} fill sizes="(min-width: 1024px) 15vw, 30vw" className="object-cover" />
              </div>
              <div className="reveal-pop relative aspect-square overflow-hidden rounded-2xl sm:rounded-3xl [--reveal-i:2]">
                <Image src={publicPath(HERO_PRODUCT)} unoptimized alt={t.heroProductAlt} fill sizes="(min-width: 1024px) 15vw, 30vw" className="object-cover" />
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

const BANNER = "/images/private-label/Banner_PLP_v3.webp";

/** The banner split into its three groups, for screens where its text would be too small to read. */
const PACK_CARDS: { id: PackCardId; src: string; width: number; height: number }[] = [
  { id: "powder", src: "/images/private-label/pack-powder.webp", width: 1080, height: 1080 },
  { id: "granules", src: "/images/private-label/pack-granules.webp", width: 1080, height: 1080 },
  { id: "liquid", src: "/images/private-label/pack-liquid.webp", width: 1080, height: 1080 },
];

/**
 * From lg: the packaging banner, linking to the enquiry form. Below lg: the same content as static stacked
 * cards (not links, so a tap on a photo never jumps away); the last one carries the real enquiry button.
 */
export function PrivateLabelPackaging({ locale, enquireLabel }: { locale: Locale; enquireLabel: string }) {
  const t = privateLabel[locale];
  return (
    <section aria-labelledby="pl-packaging-title" className="section-y bg-surface-dark">
      <Reveal>
        <Container>
          <SectionHeading eyebrow={t.packagingEyebrow} title={t.packagingTitle} id="pl-packaging-title" tone="dark" className="reveal">
            <p>{t.packagingText}</p>
          </SectionHeading>

          <Link
            href="#form"
            aria-label={enquireLabel}
            className="reveal relative mt-12 hidden aspect-[7/3] overflow-hidden rounded-3xl outline-offset-4 focus-visible:outline-2 focus-visible:outline-leaf lg:block"
            style={stagger(1)}
          >
            <Image
              src={publicPath(BANNER)}
              unoptimized
              alt={t.packagingBannerAlt}
              fill
              sizes="(min-width: 1344px) 1264px, 100vw"
              className="object-cover"
            />
          </Link>

          <div className="reveal mx-auto mt-10 grid max-w-[32.5rem] gap-4 lg:hidden" style={stagger(1)}>
            {PACK_CARDS.map(({ id, src, width, height }, i) => (
              <div key={id} className="relative">
                <Image
                  src={publicPath(src)}
                  unoptimized
                  alt={t.packagingCards[id]}
                  width={width}
                  height={height}
                  sizes="(min-width: 640px) 520px, 92vw"
                  className="h-auto w-full rounded-2xl sm:rounded-3xl"
                />
                {/* The last card has empty space at the bottom (below ~75%) - the enquiry button sits there. */}
                {i === PACK_CARDS.length - 1 && (
                  <Link
                    href="#form"
                    className={buttonClass({
                      variant: "outline",
                      className: "absolute bottom-[6%] left-1/2 -translate-x-1/2 shadow-lg sm:h-13 sm:px-7 sm:text-base",
                    })}
                  >
                    {enquireLabel}
                    <IconArrowRight className={buttonArrowClass} />
                  </Link>
                )}
              </div>
            ))}
          </div>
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
