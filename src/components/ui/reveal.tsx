"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Watches every `.reveal` item inside it separately and marks each `data-shown` the first time
 * about 20% of it is on screen, so items further down animate when the visitor actually reaches
 * them. Each item is unobserved once shown. The animation itself is CSS (globals.css); without JS
 * or with reduced motion everything is simply visible.
 */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.shown = "";
          io.unobserve(entry.target);
        }
      },
      { threshold: 0.2 },
    );
    root.querySelectorAll(".reveal").forEach((item) => io.observe(item));
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} data-reveal className={className}>
      {children}
    </div>
  );
}
