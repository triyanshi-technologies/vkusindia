"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Marks itself `data-shown` the first time it scrolls into view, then stops observing.
 * The `.reveal` children animate in from CSS (globals.css); without JS or with reduced
 * motion they are simply visible.
 */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        el.dataset.shown = "";
        io.disconnect();
      },
      // Fires once the top edge is ~15% into the viewport; a ratio threshold would never
      // be reached by sections taller than the screen.
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} data-reveal className={className}>
      {children}
    </div>
  );
}
