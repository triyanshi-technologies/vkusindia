import Image from "next/image";
import Link from "next/link";

import {
  chicoryProcess,
  processPhotos,
  type ProcessChapter,
  type ProcessChapterId,
} from "@/content/chicory-process";
import type { ProcessRoute, ProductSummary } from "@/content/types";
import type { Locale } from "@/i18n/config";
import { href } from "@/i18n/routing";
import { publicPath } from "@/lib/public-path";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { IconArrowUpRight } from "@/components/ui/icons";

import { chapterAnchor, chapterIcons } from "./chapter-icons";
import { ProcessStem } from "./process-stem";

/** Each chapter's content card; dark tones switch the text inside to light. */
const chapterTones: Record<ProcessChapterId, { card: string; dark: boolean }> = {
  field: { card: "bg-leaf/20", dark: false },
  drying: { card: "bg-paper ring-1 ring-line", dark: false },
  roasting: { card: "bg-surface-dark", dark: true },
  // Olive darkened so light text stays readable on it.
  dispatch: { card: "bg-[color-mix(in_oklab,var(--color-olive)_75%,black)]", dark: true },
};

type ProductLink = { label: string; href: string };

interface ProcessJourneyProps {
  locale: Locale;
  /** Listed products; each appears at the chapter where its `processRoute` leaves the process. */
  products: ProductSummary[];
}

/**
 * Full "seed to cup" process: chapters alternate photo and text around a central stem
 * (criss-cross from lg); below lg the stem runs on the left with text above the photo.
 */
export function ProcessJourney({ locale, products }: ProcessJourneyProps) {
  const t = chicoryProcess[locale];
  const linksFor = (route?: ProcessRoute): ProductLink[] =>
    route
      ? products
          .filter((product) => product.processRoute === route)
          .map((product) => ({ label: product.name, href: href(locale, `/products/${product.slug}`) }))
      : [];

  return (
    <section aria-label={t.title} className="section-y">
      <Container>
        <ProcessStem lineClassName="left-5 lg:left-1/2">
          {t.chapters.map((chapter, index) => (
            <Chapter
              key={chapter.id}
              chapter={chapter}
              index={index}
              outputLabel={t.outputLabel}
              linksFor={linksFor}
            />
          ))}
        </ProcessStem>
      </Container>
    </section>
  );
}

interface ChapterProps {
  chapter: ProcessChapter;
  index: number;
  outputLabel: string;
  linksFor: (route?: ProcessRoute) => ProductLink[];
}

function Chapter({ chapter, index, outputLabel, linksFor }: ChapterProps) {
  const Icon = chapterIcons[chapter.id];
  const { card, dark } = chapterTones[chapter.id];
  // Even chapters: photo left, text right; odd chapters swap sides.
  const photoFirst = index % 2 === 0;

  return (
    <li
      id={chapterAnchor(chapter.id)}
      className="group/chapter relative grid scroll-mt-28 gap-8 pb-16 pl-14 last:pb-0 sm:pl-20 lg:grid-cols-2 lg:gap-x-28 lg:pb-24 lg:pl-0"
    >
      {/* State comes from ProcessStem: passed = filled, current = filled + halo, upcoming = outline. */}
      <span
        data-marker
        className={cn(
          "absolute top-0 left-0 z-10 grid size-10 place-items-center rounded-full bg-paper text-xl text-olive ring-1 ring-line lg:left-1/2 lg:size-12 lg:-translate-x-1/2 lg:text-2xl",
          "transition-[background-color,color,box-shadow,scale] duration-300 ease-soft motion-reduce:transition-none",
          "group-data-[state=passed]/chapter:bg-leaf group-data-[state=passed]/chapter:text-ink group-data-[state=passed]/chapter:ring-leaf",
          "group-data-[state=current]/chapter:scale-110 group-data-[state=current]/chapter:bg-leaf group-data-[state=current]/chapter:text-ink group-data-[state=current]/chapter:ring-leaf group-data-[state=current]/chapter:shadow-[0_0_0_7px_rgb(165_200_59/0.28)]",
        )}
      >
        <Icon />
      </span>

      <div className={cn("min-w-0 lg:row-start-1", photoFirst ? "lg:col-start-2" : "lg:col-start-1")}>
        <p className="flex flex-wrap items-baseline gap-x-3 pt-2.5 text-[0.8125rem] font-medium tracking-[0.14em] text-muted-strong uppercase lg:pt-3.5">
          <span className="text-olive tabular-nums">{String(index + 1).padStart(2, "0")}</span>
          {chapter.period && <span>{chapter.period}</span>}
        </p>
        <h2 className="mt-2 font-serif text-3xl leading-tight text-ink transition-colors duration-300 group-data-[state=upcoming]/chapter:text-ink/45 motion-reduce:transition-none sm:text-[2.25rem]">
          {chapter.title}
        </h2>

        <div className={cn("mt-6 rounded-[1.75rem] p-5 sm:p-8", card, dark && "text-paper")}>
          {chapter.notes.length > 0 && (
            <ul className={cn("space-y-2 text-[0.9375rem]", dark ? "text-paper/80" : "text-muted-strong")}>
              {chapter.notes.map((note) => (
                <li key={note} className="relative pl-5">
                  <span
                    aria-hidden="true"
                    className={cn("absolute top-[0.6em] left-0 size-1.5 rounded-full", dark ? "bg-leaf" : "bg-olive")}
                  />
                  {note}
                </li>
              ))}
            </ul>
          )}

          {chapter.facts.length > 0 && (
            // Two per row inside the card; a set of three fits one row on wide screens.
            <dl
              className={cn(
                "mt-6 grid grid-cols-2 gap-x-4 gap-y-5 first:mt-0 sm:gap-x-6",
                chapter.facts.length === 3 && "xl:grid-cols-3",
              )}
            >
              {chapter.facts.map((fact) => (
                <div
                  key={fact.label}
                  className={cn("flex flex-col gap-1 border-t pt-3", dark ? "border-paper/15" : "border-ink/10")}
                >
                  <dt className={cn("order-last text-sm", dark ? "text-paper/60" : "text-muted-strong")}>
                    {fact.label}
                  </dt>
                  <dd
                    className={cn(
                      "font-serif text-xl whitespace-nowrap xs:text-[1.75rem] sm:text-3xl lg:text-[1.75rem] xl:text-3xl",
                      dark ? "text-leaf" : "text-ink",
                    )}
                  >
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {chapter.branches && (
            <div className="mt-8">
              {/* The stem forks into the two routes on wider screens. */}
              <svg
                aria-hidden="true"
                viewBox="0 0 100 40"
                preserveAspectRatio="none"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="hidden h-10 w-full text-leaf sm:block"
              >
                <path
                  d="M50 0V12C50 24 25 18 25 40M50 12C50 24 75 18 75 40"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
                {chapter.branches.map((branch) => (
                  <div key={branch.route} className="rounded-2xl border border-paper/15 p-5">
                    <h3 className="font-serif text-xl text-paper">{branch.title}</h3>
                    <p className="mt-1.5 text-sm text-paper/70">{branch.text}</p>
                    <ProductLinks links={linksFor(branch.route)} dark className="mt-4" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <ProductLinks links={linksFor(chapter.output)} label={outputLabel} className="mt-6" />
      </div>

      <div
        className={cn(
          "relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-mist lg:row-start-1 lg:mt-3",
          photoFirst ? "lg:col-start-1" : "lg:col-start-2",
        )}
      >
        <Image
          src={publicPath(processPhotos[chapter.id])}
          unoptimized
          alt={chapter.imageAlt}
          fill
          sizes="(min-width: 1280px) 560px, (min-width: 1024px) 42vw, (min-width: 640px) 85vw, 80vw"
          className="object-cover"
        />
      </div>
    </li>
  );
}

function ProductLinks({
  links,
  label,
  dark = false,
  className,
}: {
  links: ProductLink[];
  label?: string;
  dark?: boolean;
  className?: string;
}) {
  if (!links.length) return null;
  return (
    <div className={className}>
      {label && (
        <p className="text-xs font-medium tracking-[0.12em] text-muted-strong uppercase">{label}</p>
      )}
      <ul className={cn("flex flex-wrap gap-2", label && "mt-2.5")}>
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm transition-colors",
                dark
                  ? "bg-paper/10 text-paper hover:bg-leaf hover:text-ink"
                  : "border border-line bg-paper text-ink hover:border-olive hover:text-olive",
              )}
            >
              {link.label}
              <IconArrowUpRight className="size-3.5" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
