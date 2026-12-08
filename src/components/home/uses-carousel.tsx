"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { IconArrowRight } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

interface UsesCarouselProps {
  title: ReactNode;
  prevLabel: string;
  nextLabel: string;
  /** Server-rendered `<li>` cards. */
  children: ReactNode;
}

/**
 * Native scroll-snap row (swipe/trackpad work without JS); the arrows only add
 * one-card steps and disable themselves at either end.
 */
export function UsesCarousel({ title, prevLabel, nextLabel, children }: UsesCarouselProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const update = () =>
      setEdges({
        start: list.scrollLeft <= 1,
        end: list.scrollLeft + list.clientWidth >= list.scrollWidth - 1,
      });
    update();
    const ro = new ResizeObserver(update);
    ro.observe(list);
    list.addEventListener("scroll", update, { passive: true });
    return () => {
      ro.disconnect();
      list.removeEventListener("scroll", update);
    };
  }, []);

  const step = (dir: 1 | -1) => {
    const list = listRef.current;
    const card = list?.firstElementChild as HTMLElement | null;
    if (!list || !card) return;
    const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: reduce ? "auto" : "smooth" });
  };

  const arrowClass =
    "grid size-11 place-items-center rounded-full border border-paper/20 text-lg text-paper transition-colors hover:border-leaf hover:bg-leaf hover:text-ink disabled:pointer-events-none disabled:opacity-35";

  return (
    <>
      <div className="flex items-center justify-between gap-4">
        {title}
        <div className="flex shrink-0 gap-2">
          <button type="button" aria-label={prevLabel} disabled={edges.start} onClick={() => step(-1)} className={arrowClass}>
            <IconArrowRight className="rotate-180" />
          </button>
          <button type="button" aria-label={nextLabel} disabled={edges.end} onClick={() => step(1)} className={arrowClass}>
            <IconArrowRight />
          </button>
        </div>
      </div>
      <ul
        ref={listRef}
        className={cn(
          "mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain sm:gap-5 lg:mt-8",
          "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        )}
      >
        {children}
      </ul>
    </>
  );
}
