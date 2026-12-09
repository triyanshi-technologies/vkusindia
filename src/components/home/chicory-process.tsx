import Image from "next/image";
import Link from "next/link";

import { chicoryProcess, usePhotos, useProducts, type ProcessUseId } from "@/content/chicory-process";
import type { ProductSummary } from "@/content/types";
import type { Locale } from "@/i18n/config";
import { href } from "@/i18n/routing";
import { publicPath } from "@/lib/public-path";
import { cn } from "@/lib/utils";
import { buttonArrowClass, buttonClass } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import {
  IconArrowRight,
  IconArrowUpRight,
  IconBread,
  IconCheck,
  IconCup,
  IconCupcake,
  IconFlame,
  IconLeaf,
  IconNoCaffeine,
  IconSprout,
  IconSun,
} from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { chapterAnchor, chapterIcons } from "@/components/process/chapter-icons";

import { UsesSlideshow } from "./uses-slideshow";

/**
 * lg grid cell per card: the four corners around the centred heading, staggered like an orbit.
 * Reveal: each card animates when it reaches the screen - rising on small screens, drifting in from
 * its own side from lg; --reveal-i staggers the two cards of a row.
 */
const cardReveal = "[--reveal-duration:1000ms] [--reveal-scale:0.96] [--reveal-y:2.5rem] lg:[--reveal-y:0]";
const cardPlacement = [
  `lg:col-start-1 lg:row-start-1 lg:mt-10 ${cardReveal} lg:[--reveal-x:-2.5rem]`,
  `lg:col-start-3 lg:row-start-1 ${cardReveal} lg:[--reveal-i:1] lg:[--reveal-x:2.5rem]`,
  `lg:col-start-1 lg:row-start-2 ${cardReveal} lg:[--reveal-x:-2.5rem]`,
  `lg:col-start-3 lg:row-start-2 lg:mt-10 ${cardReveal} lg:[--reveal-i:1] lg:[--reveal-x:2.5rem]`,
];

/** One icon per fact tile, in the order of `facts` in the content file. */
const factIcons: Record<ProcessUseId, (typeof IconCheck)[]> = {
  coffee: [IconFlame, IconCup, IconCheck],
  caffeineFree: [IconNoCaffeine, IconSprout, IconCup],
  bakery: [IconBread, IconCheck, IconLeaf],
  confectionery: [IconCupcake, IconCheck, IconLeaf],
  supplements: [IconSun, IconCheck, IconSprout],
};

/** Home "seed to cup" overview: four step cards around the heading, linking to the process page. */
export function ChicoryProcess({ locale, products }: { locale: Locale; products: ProductSummary[] }) {
  const t = chicoryProcess[locale];
  const processHref = href(locale, "/process");
  const productBySlug = new Map(products.map((product) => [product.slug, product]));

  return (
    <section aria-labelledby="process-title" className="section-y overflow-hidden bg-mist lg:pt-28">
      <Reveal>
        <Container>
          <div className="relative grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-x-8 lg:gap-y-20 xl:gap-x-12">
            {/* Concentric rings behind the heading; decorative, wide screens only. Sized from the cards
                area (3rem past it top and bottom), so they always fit inside the section padding. */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -inset-y-12 hidden lg:block">
              <svg viewBox="0 0 100 100" className="reveal size-full [--reveal-scale:0.96] [--reveal-y:0]">
                {[49.5, 41, 32.5].map((r) => (
                  <circle
                    key={r}
                    cx="50"
                    cy="50"
                    r={r}
                    fill="none"
                    stroke="currentColor"
                    vectorEffect="non-scaling-stroke"
                    className="text-ink/10"
                  />
                ))}
              </svg>
            </div>

            <div className="reveal relative mb-6 text-center sm:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mb-0 lg:self-center">
              <SectionHeading eyebrow={t.eyebrow} title={t.title} id="process-title" className="mx-auto">
                <p className="mx-auto max-w-md">{t.intro}</p>
              </SectionHeading>
              <Link href={processHref} className={buttonClass({ className: "mt-8" })}>
                {t.more}
                <IconArrowRight className={buttonArrowClass} />
              </Link>
            </div>

            {t.chapters.map((chapter, index) => {
              const Icon = chapterIcons[chapter.id];
              return (
                // Wrapper takes the grid cell and the reveal, so the card's own hover transition stays untouched.
                <div key={chapter.id} className={cn("reveal self-start", cardPlacement[index])}>
                  <Link
                    href={`${processHref}#${chapterAnchor(chapter.id)}`}
                    className="group relative block rounded-3xl border border-line bg-paper p-6 transition-colors duration-300 hover:border-leaf sm:p-7"
                  >
                    <div className="flex items-start justify-between gap-4">
                      {/* Pop-in on its own wrapper so the icon's hover colour transition is untouched. */}
                      <div className="reveal-pop">
                        <span className="grid size-12 place-items-center rounded-full bg-leaf/20 text-2xl text-olive transition-colors duration-300 group-hover:bg-leaf group-hover:text-ink">
                          <Icon />
                        </span>
                      </div>
                      <span className="text-[0.8125rem] font-medium tracking-[0.14em] text-olive tabular-nums">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-8 font-serif text-2xl leading-tight text-ink">{chapter.title}</h3>
                    <p className="mt-2.5 text-[0.9375rem] text-muted-strong">{chapter.summary}</p>
                  </Link>
                </div>
              );
            })}
          </div>
        </Container>

        {/* Same gap as the section top padding (section-y / lg:pt-28). */}
        <Container className="mt-14 lg:mt-28">
          {/* Dark band so the uses stand out between the light process and the white seals. */}
          <div className="reveal rounded-[2rem] bg-surface-dark px-6 py-6 text-paper sm:px-10 sm:py-7 lg:px-12">
            <UsesSlideshow
              title={<h3 className="font-serif text-2xl text-paper sm:text-[1.75rem]">{t.usesTitle}</h3>}
              labels={{
                prev: t.usesPrev,
                next: t.usesNext,
                pause: t.usesPause,
                play: t.usesPlay,
                slide: t.usesSlide,
              }}
              slides={t.uses.map((use, index) => {
                const Icons = factIcons[use.id];
                const related = useProducts[use.id].flatMap((slug) => productBySlug.get(slug) ?? []);
                return (
                  <div key={use.id} className="grid gap-5 md:grid-cols-[5fr_7fr] md:items-center lg:gap-10">
                    <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-paper/10">
                      <Image
                        src={publicPath(usePhotos[use.id])}
                        unoptimized
                        alt=""
                        fill
                        sizes="(min-width: 1280px) 470px, (min-width: 768px) 40vw, 90vw"
                        className="object-cover"
                      />
                    </div>

                    <div>
                      <p className="text-[0.8125rem] font-medium tracking-[0.14em] text-leaf tabular-nums">
                        {String(index + 1).padStart(2, "0")} / {String(t.uses.length).padStart(2, "0")}
                      </p>
                      <h4 className="mt-2 font-serif text-2xl leading-tight text-paper sm:text-[1.625rem]">
                        {use.label}
                      </h4>
                      <p className="mt-2 text-[0.9375rem] leading-relaxed text-paper/70">{use.text}</p>

                      <ul className="mt-5 grid gap-2.5 sm:grid-cols-3">
                        {use.facts.map((fact, i) => {
                          const Icon = Icons[i] ?? IconCheck;
                          return (
                            <li key={fact.label} className="rounded-xl border border-paper/10 bg-paper/[0.04] p-3">
                              <span className="flex items-center gap-2">
                                <Icon className="size-4 shrink-0 text-leaf" aria-hidden="true" />
                                <span className="font-serif text-lg leading-tight text-paper">{fact.value}</span>
                              </span>
                              <span className="mt-1 block text-xs leading-snug text-paper/60">{fact.label}</span>
                            </li>
                          );
                        })}
                      </ul>

                      {related.length > 0 && (
                        <div className="mt-5">
                          <p className="text-[0.8125rem] text-paper/60">{t.usesProducts}</p>
                          <ul className="mt-2 flex flex-wrap gap-2">
                            {related.map((product) => (
                              <li key={product.slug}>
                                <Link
                                  href={href(locale, `/products/${product.slug}`)}
                                  className="inline-flex items-center gap-1.5 rounded-full border border-paper/20 px-3 py-1 text-sm text-paper transition-colors hover:border-leaf hover:bg-leaf hover:text-ink"
                                >
                                  {product.name}
                                  <IconArrowUpRight className="size-3.5" aria-hidden="true" />
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            />
          </div>
        </Container>
      </Reveal>
    </section>
  );
}
