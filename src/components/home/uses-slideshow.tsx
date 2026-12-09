"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { IconArrowRight } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

interface UsesSlideshowProps {
  title: ReactNode;
  /** Server-rendered slide bodies, in order. */
  slides: ReactNode[];
  labels: { prev: string; next: string; pause: string; play: string; slide: string };
}

/** How long each slide stays. */
const SLIDE_MS = 6000;

/**
 * Auto-advancing slideshow. All slides share one grid cell, so the height is the tallest slide's
 * and nothing jumps; inactive slides are hidden and inert. Any pause (button, hover, keyboard focus,
 * off-screen, hidden tab) clears the timer; resuming starts a full interval again.
 * Reduced motion: no autoplay, buttons only.
 */
export function UsesSlideshow({ title, slides, labels }: UsesSlideshowProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [reduced, setReduced] = useState(false);

  const total = slides.length;
  const go = (index: number) => setActive((index + total) % total);
  const running = playing && !reduced && !hovered && !focused && onScreen && tabVisible;

  useEffect(() => {
    if (!running || total < 2) return;
    const timer = window.setTimeout(() => setActive((index) => (index + 1) % total), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [running, active, total]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry?.isIntersecting ?? false), {
      threshold: 0.4,
    });
    io.observe(root);

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReduced(motion.matches);
    const syncTab = () => setTabVisible(document.visibilityState === "visible");
    syncMotion();
    motion.addEventListener("change", syncMotion);
    document.addEventListener("visibilitychange", syncTab);
    return () => {
      io.disconnect();
      motion.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", syncTab);
    };
  }, []);

  const controlClass =
    "grid size-11 place-items-center rounded-full border border-paper/20 text-lg text-paper transition-colors hover:border-leaf hover:bg-leaf hover:text-ink";
  const fill = (text: string, n: number) => text.replace("{n}", String(n)).replace("{total}", String(total));

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      // Mouse only: a tap on a phone must not leave the slideshow "hovered".
      onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      // Keyboard focus only, so clicking Play or an arrow does not pause it again.
      onFocus={(event) => event.target.matches(":focus-visible") && setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div className="flex items-center justify-between gap-4">
        {title}
        <div className="flex shrink-0 gap-2">
          <button type="button" aria-label={labels.prev} onClick={() => go(active - 1)} className={controlClass}>
            <IconArrowRight className="rotate-180" />
          </button>
          {!reduced && (
            <button
              type="button"
              aria-label={playing ? labels.pause : labels.play}
              onClick={() => setPlaying((value) => !value)}
              className={controlClass}
            >
              {playing ? <PauseGlyph /> : <PlayGlyph />}
            </button>
          )}
          <button type="button" aria-label={labels.next} onClick={() => go(active + 1)} className={controlClass}>
            <IconArrowRight />
          </button>
        </div>
      </div>

      <div
        // Announce slide changes only when the visitor drives them, not on every autoplay step.
        aria-live={running ? "off" : "polite"}
        className="mt-5 grid lg:mt-6"
        onTouchStart={(event) => (touchX.current = event.touches[0]?.clientX ?? null)}
        onTouchEnd={(event) => {
          const start = touchX.current;
          const end = event.changedTouches[0]?.clientX;
          touchX.current = null;
          if (start == null || end == null || Math.abs(end - start) < 40) return;
          go(active + (end < start ? 1 : -1));
        }}
      >
        {slides.map((slide, index) => (
          <div
            key={index}
            role="group"
            aria-roledescription="slide"
            aria-label={fill(labels.slide, index + 1)}
            aria-hidden={index !== active}
            inert={index !== active}
            className={cn(
              "[grid-area:1/1] transition-opacity duration-700 ease-out motion-reduce:transition-none",
              index === active ? "opacity-100" : "invisible opacity-0",
            )}
          >
            {slide}
          </div>
        ))}
      </div>

    </div>
  );
}

const PauseGlyph = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-4">
    <rect x="6" y="5" width="4" height="14" rx="1" />
    <rect x="14" y="5" width="4" height="14" rx="1" />
  </svg>
);

const PlayGlyph = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-4">
    <path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5Z" />
  </svg>
);
