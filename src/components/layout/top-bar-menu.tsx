"use client";

import { useEffect, useId, useRef, useState, type FocusEvent, type ReactNode } from "react";

import { IconChevronDown } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export interface TopBarGroup {
  /** Optional heading, e.g. the country of the numbers below it. */
  label?: string;
  links: { href: string; text: string }[];
}

interface TopBarMenuProps {
  icon: ReactNode;
  /** Visible on the trigger, e.g. "WhatsApp". */
  label: string;
  /** Read after the label by screen readers, e.g. "all WhatsApp numbers". */
  hint: string;
  groups: TopBarGroup[];
}

/** Top-bar dropdown listing every contact of one kind; closes on outside click, Escape, blur or a link click. */
export function TopBarMenu({ icon, label, hint, groups }: TopBarMenuProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const rootRef = useRef<HTMLLIElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [open]);

  const onBlur = (event: FocusEvent<HTMLLIElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
  };

  return (
    <li
      ref={rootRef}
      className="relative"
      onBlur={onBlur}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          triggerRef.current?.focus();
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex items-center gap-2 transition-colors hover:text-paper aria-expanded:text-paper"
      >
        {icon}
        {label}
        <span className="sr-only"> - {hint}</span>
        <IconChevronDown className={cn("text-xs transition-transform duration-200", open && "rotate-180")} />
      </button>

      <div
        id={panelId}
        className={cn(
          "absolute top-full right-0 z-50 mt-2 min-w-60 rounded-2xl border border-line bg-paper py-2 text-[0.9375rem] text-ink shadow-[0_24px_40px_-24px_rgb(34_34_34/0.3)] transition-[opacity,visibility] duration-200",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        {groups.map((group, index) => (
          <div key={group.label ?? index} className="border-line not-first:mt-1 not-first:border-t not-first:pt-1">
            {group.label && (
              <p className="px-5 pt-2 pb-1 text-xs font-medium tracking-[0.12em] text-muted-strong uppercase">{group.label}</p>
            )}
            <ul>
              {group.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 px-5 py-2 whitespace-nowrap transition-colors hover:bg-mist hover:text-olive"
                  >
                    {icon}
                    {link.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </li>
  );
}
