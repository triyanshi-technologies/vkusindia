import Image from "next/image";
import Link from "next/link";
import type { ComponentType, CSSProperties, ReactNode, SVGProps } from "react";

import { chicoryProcess, processPhotos, type ProcessChapterId } from "@/content/chicory-process";
import { privateLabel, type PackVariantId, type StandardId } from "@/content/private-label";
import type { Locale } from "@/i18n/config";
import { href } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { buttonClass } from "@/components/ui/button";
import { Breadcrumbs, type Crumb } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";
import {
  IconArrowRight,
  IconCertificate,
  IconCheck,
  IconCube,
  IconDrop,
  IconGranules,
  IconLeaf,
  IconNoCaffeine,
  IconPowder,
  IconSachet,
  IconSprout,
  IconWheatOff,
} from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";


type Icon = ComponentType<SVGProps<SVGSVGElement>>;

const stagger = (index: number) => ({ "--reveal-i": index }) as CSSProperties;

function Photo({ locale, id, sizes, preload }: { locale: Locale; id: ProcessChapterId; sizes: string; preload?: boolean }) {
  const alt = chicoryProcess[locale].chapters.find((chapter) => chapter.id === id)?.imageAlt ?? "";
  return <Image src={processPhotos[id]} alt={alt} fill sizes={sizes} preload={preload} className="object-cover" />;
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
                <Image src={HERO_RANGE} alt={t.heroRangeAlt} fill sizes="(min-width: 1024px) 31vw, 62vw" preload className="object-cover" />
              </div>
              <div className="reveal-pop relative aspect-square overflow-hidden rounded-2xl sm:rounded-3xl [--reveal-i:1]">
                <Image src={HERO_PACK} alt={t.heroPackAlt} fill sizes="(min-width: 1024px) 15vw, 30vw" className="object-cover" />
              </div>
              <div className="reveal-pop relative aspect-square overflow-hidden rounded-2xl sm:rounded-3xl [--reveal-i:2]">
                <Image src={HERO_PRODUCT} alt={t.heroProductAlt} fill sizes="(min-width: 1024px) 15vw, 30vw" className="object-cover" />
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
                      src={step.photo}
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

const BANNER = "/images/private-label/Banner_PLP_v2.webp";

const variantIcons: Record<PackVariantId, Icon> = {
  powder: IconPowder,
  granules: IconGranules,
  cubes: IconCube,
  sachet: IconSachet,
  liquid: IconDrop,
};

const standardIcons: Record<StandardId, Icon> = {
  natural: IconSprout,
  caffeineFree: IconNoCaffeine,
  glutenFree: IconWheatOff,
  vegetarian: IconLeaf,
};

/**
 * Packaging banner with a strip of variants, a CTA and quality badges. From xl the strip sits on the
 * banner's plain bottom band (the lowest ~23% of the image); on smaller screens that band is too short
 * to read, so the same strip follows the banner as a card.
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

          {/* One rounded block: banner, then the strip as an attached footer. From xl the strip moves onto the banner's
              plain bottom band as frosted glass (the labels in the image end at ~74.5% of its height). Below lg: stacked;
              1024-1279: variants | badges side by side, CTA below. */}
          <div className="reveal relative mt-12 overflow-hidden rounded-2xl bg-mist sm:rounded-3xl" style={stagger(1)}>
            <div className="relative aspect-[7/3]">
              <Image src={BANNER} alt={t.packagingBannerAlt} fill sizes="(min-width: 1344px) 1264px, 100vw" className="object-cover" />
            </div>

            <div className="flex flex-col items-center gap-6 border-t border-line px-3 py-6 sm:gap-7 sm:px-8 sm:py-8 lg:grid lg:grid-cols-2 lg:gap-x-8 xl:absolute xl:inset-x-[1.5%] xl:flex xl:flex-row xl:justify-between xl:gap-6 xl:top-[76%] xl:bottom-[2.5%] xl:rounded-2xl xl:border xl:border-paper/70 xl:bg-paper/45 xl:px-[2%] xl:py-0 xl:shadow-[0_12px_32px_-16px_rgb(34_34_34/0.45)] xl:backdrop-blur-md">
              <StripGroup title={t.variantsTitle}>
                <ul className="flex w-full flex-wrap justify-center gap-y-4 xl:flex-nowrap xl:divide-x xl:divide-ink/25">
                  {t.variants.map(({ id, label }) => {
                    const VariantIcon = variantIcons[id];
                    return (
                      <li key={id} className="flex w-1/3 min-w-0 flex-col items-center gap-1.5 px-0.5 text-center min-[360px]:w-1/5 sm:px-1 xl:w-auto xl:px-4">
                        <VariantIcon className="size-7 text-ink sm:size-8 xl:size-7" />
                        <span className={stripLabelClass}>{label}</span>
                      </li>
                    );
                  })}
                </ul>
              </StripGroup>

              <Link
                href="#form"
                className={buttonClass({ variant: "dark", className: "order-last w-full shrink-0 sm:w-auto lg:col-span-2 lg:justify-self-center xl:order-none" })}
              >
                {enquireLabel}
                <IconArrowRight className="size-4" />
              </Link>

              <StripGroup title={t.standardsTitle}>
                <ul className="grid w-full grid-cols-2 gap-y-4 sm:grid-cols-4">
                  {t.standards.map(({ id, label }) => {
                    const StandardIcon = standardIcons[id];
                    return (
                      <li key={id} className="flex min-w-0 flex-col items-center gap-1.5 px-1 text-center xl:px-2">
                        <span className="grid size-10 place-items-center rounded-full border-2 border-olive text-olive sm:size-11 xl:size-10">
                          <StandardIcon className="size-5" />
                        </span>
                        <span className={stripLabelClass}>{label}</span>
                      </li>
                    );
                  })}
                </ul>
              </StripGroup>
            </div>
          </div>
        </Container>
      </Reveal>
    </section>
  );
}

const stripLabelClass = "max-w-[7.5rem] text-[0.6875rem] leading-tight font-semibold text-ink sm:text-sm lg:text-[0.8125rem]";

/** Strip group: green title between two hairlines, items below. */
function StripGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex w-full max-w-2xl min-w-0 flex-col items-center gap-3 sm:gap-4 lg:max-w-none xl:w-auto xl:gap-1.5">
      <p className="flex w-full items-center gap-3 text-center text-base font-semibold text-olive before:h-px before:min-w-4 before:flex-1 before:bg-olive/40 after:h-px after:min-w-4 after:flex-1 after:bg-olive/40 sm:text-lg xl:text-base xl:whitespace-nowrap">
        {title}
      </p>
      {children}
    </div>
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
