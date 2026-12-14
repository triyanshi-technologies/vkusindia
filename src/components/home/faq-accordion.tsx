"use client";

import { useId, useState } from "react";

import type { FaqItem } from "@/content/faq";
import { cn } from "@/lib/utils";

/**
 * One answer open at a time. Height animates via grid rows 0fr <-> 1fr (no measuring),
 * so opening one and closing another run as a single smooth transition. Closed answers
 * stay in the HTML for search engines but are `inert` (skipped by keyboard and screen readers).
 */
export function FaqAccordion({ items, className }: { items: FaqItem[]; className?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const id = useId();

  return (
    <ul className={cn("space-y-3", className)}>
      {items.map((item, index) => {
        const expanded = open === index;
        return (
          <li
            key={item.question}
            className={cn(
              "rounded-2xl border bg-paper transition-[border-color,box-shadow] duration-300",
              expanded ? "border-leaf shadow-[0_16px_32px_-20px_rgb(34_34_34/0.25)]" : "border-line hover:border-leaf/60",
            )}
          >
            <h3>
              <button
                type="button"
                id={`${id}-q${index}`}
                aria-expanded={expanded}
                aria-controls={`${id}-a${index}`}
                onClick={() => setOpen(expanded ? null : index)}
                className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left font-serif text-lg leading-snug text-ink transition-colors hover:text-olive sm:gap-6 sm:px-7 sm:py-6 sm:text-[1.375rem]"
              >
                {item.question}
                {/* Plus that turns into a minus: the vertical bar rotates onto the horizontal one. */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "relative grid size-9 shrink-0 place-items-center rounded-full border transition-colors duration-300",
                    expanded ? "border-leaf bg-leaf" : "border-line",
                  )}
                >
                  <span className="absolute h-0.5 w-3.5 rounded-full bg-ink" />
                  <span
                    className={cn(
                      "absolute h-3.5 w-0.5 rounded-full bg-ink transition-transform duration-500 ease-soft motion-reduce:transition-none",
                      expanded && "rotate-90",
                    )}
                  />
                </span>
              </button>
            </h3>
            <div
              id={`${id}-a${index}`}
              role="region"
              aria-labelledby={`${id}-q${index}`}
              inert={!expanded}
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-500 ease-soft motion-reduce:transition-none",
                expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="min-h-0 overflow-hidden">
                <div className="px-5 pb-6 text-muted-strong sm:pr-20 sm:pl-7">
                  {item.answer && <p>{item.answer}</p>}
                  {item.list && (
                    <ul className="space-y-2">
                      {item.list.map((entry) => (
                        <li key={entry} className="flex items-center gap-3">
                          <span className="size-1.5 shrink-0 rounded-full bg-leaf" />
                          {entry}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
