import Image from "next/image";
import Link from "next/link";

import { chicoryProcess, usePhotos } from "@/content/chicory-process";
import type { Locale } from "@/i18n/config";
import { href } from "@/i18n/routing";
import { publicPath } from "@/lib/public-path";
import { cn } from "@/lib/utils";
import { buttonArrowClass, buttonClass } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { IconArrowRight } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { chapterAnchor, chapterIcons } from "@/components/process/chapter-icons";

import { UsesCarousel } from "./uses-carousel";

/**
 * lg grid cell per card: the four corners around the centred heading, staggered like an orbit.
 * Reveal: cards rise in order on small screens; from lg they drift in from their own side.
 */
const cardPlacement = [
  "lg:col-start-1 lg:row-start-1 lg:mt-10 [--reveal-i:1] lg:[--reveal-x:-1rem] lg:[--reveal-y:0]",
  "lg:col-start-3 lg:row-start-1 [--reveal-i:2] lg:[--reveal-x:1rem] lg:[--reveal-y:0]",
  "lg:col-start-1 lg:row-start-2 [--reveal-i:3] lg:[--reveal-x:-1rem] lg:[--reveal-y:0]",
  "lg:col-start-3 lg:row-start-2 lg:mt-10 [--reveal-i:4] lg:[--reveal-x:1rem] lg:[--reveal-y:0]",
];

/** Home "seed to cup" overview: four step cards around the heading, linking to the process page. */
export function ChicoryProcess({ locale }: { locale: Locale }) {
  const t = chicoryProcess[locale];
  const processHref = href(locale, "/process");

  return (
    <section aria-labelledby="process-title" className="section-y overflow-hidden bg-mist">
      <Reveal>
        <Container>
          <div className="relative grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-x-8 lg:gap-y-20 xl:gap-x-12">
            {/* Concentric rings behind the heading; decorative, wide screens only. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 hidden aspect-square w-[44rem] -translate-1/2 lg:block xl:w-[48rem]"
            >
              <div className="reveal absolute inset-0 [--reveal-scale:0.96] [--reveal-y:0]">
                {["inset-0", "inset-[9%]", "inset-[18%]"].map((inset) => (
                  <span key={inset} className={cn("absolute rounded-full border border-ink/10", inset)} />
                ))}
              </div>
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
                      <span className="grid size-12 place-items-center rounded-full bg-leaf/20 text-2xl text-olive transition-colors duration-300 group-hover:bg-leaf group-hover:text-ink">
                        <Icon />
                      </span>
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

        <Container className="mt-12 lg:mt-14">
          {/* Dark band so the uses stand out between the light process and the white seals. */}
          <div className="reveal rounded-[2rem] bg-surface-dark px-6 py-7 text-paper [--reveal-i:5] sm:px-10 sm:py-9 lg:px-12">
            <UsesCarousel
              title={<h3 className="font-serif text-2xl text-paper sm:text-[1.75rem]">{t.usesTitle}</h3>}
              prevLabel={t.usesPrev}
              nextLabel={t.usesNext}
            >
              {t.uses.map((use) => (
                // 1 card + peek on phones, then 2 / 3 / 4 per view.
                <li
                  key={use.id}
                  className="w-[82%] shrink-0 snap-start sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)] xl:w-[calc((100%-3.75rem)/4)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-paper/10">
                    <Image
                      src={publicPath(usePhotos[use.id])}
                      unoptimized
                      alt=""
                      fill
                      sizes="(min-width: 1280px) 300px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 82vw"
                      className="object-cover"
                    />
                  </div>
                  <h4 className="mt-4 font-medium text-paper">{use.label}</h4>
                  <p className="mt-1 text-sm text-paper/65">{use.text}</p>
                </li>
              ))}
            </UsesCarousel>
          </div>
        </Container>
      </Reveal>
    </section>
  );
}
