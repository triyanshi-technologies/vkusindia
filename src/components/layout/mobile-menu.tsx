"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type MouseEvent, type ReactNode } from "react";

import { Container } from "@/components/ui/container";
import { buttonClass } from "@/components/ui/button";
import {
  IconChevronDown,
  IconClose,
  IconMail,
  IconMenu,
  IconWhatsApp,
} from "@/components/ui/icons";

import { NavLink } from "./nav-link";
import { ProductTiles, type MenuProduct } from "./products-menu";

interface MobileMenuProps {
  items: { href: string; label: string; exact?: boolean }[];
  /** The nav item rendered as an accordion of product tiles. */
  productsHref: string;
  products: MenuProduct[];
  contact: { phone: string; phoneHref: string; email: string; whatsappHref: string };
  cta: { href: string; label: string };
  labels: { open: string; close: string; nav: string };
  /** Rendered inside the panel (e.g. the language switcher). */
  children?: ReactNode;
}

const topLinkClass =
  "block py-4 font-serif text-[1.75rem] leading-tight text-ink aria-[current=page]:text-olive";

export function MobileMenu({
  items,
  productsHref,
  products,
  contact,
  cta,
  labels,
  children,
}: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const [panelTop, setPanelTop] = useState(0);
  const panelId = useId();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    const onViewportChange = () => {
      const header = menuButtonRef.current?.closest("header");
      setPanelTop(header?.getBoundingClientRect().bottom ?? 0);
    };
    const root = document.documentElement;
    root.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onViewportChange);
    window.addEventListener("scroll", onViewportChange, true);
    return () => {
      root.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onViewportChange);
      window.removeEventListener("scroll", onViewportChange, true);
    };
  }, [open]);

  const closeOnLink = (event: MouseEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("a")) setOpen(false);
  };

  return (
    <>
      <button
        ref={menuButtonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          if (!open) {
            const header = menuButtonRef.current?.closest("header");
            setPanelTop(header?.getBoundingClientRect().bottom ?? 0);
          }
          setOpen((value) => !value);
        }}
        className="grid size-11 place-items-center rounded-full border border-line text-xl text-ink transition-colors hover:border-ink lg:hidden"
      >
        {open ? <IconClose /> : <IconMenu />}
        <span className="sr-only">{open ? labels.close : labels.open}</span>
      </button>

      <div
        id={panelId}
        hidden={!open}
        onClick={closeOnLink}
        style={{ top: panelTop }}
        className="fixed inset-x-0 bottom-0 z-30 overflow-y-auto border-t border-line bg-paper lg:hidden"
      >
        <Container className="flex min-h-full flex-col py-6">
          <nav aria-label={labels.nav}>
            <ul className="divide-y divide-line">
              {items.map((item) => (
                <li key={item.href}>
                  {item.href === productsHref ? (
                    <details className="group">
                      <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-serif text-[1.75rem] leading-tight text-ink [&::-webkit-details-marker]:hidden">
                        {item.label}
                        <IconChevronDown className="text-xl transition-transform duration-200 group-open:rotate-180" />
                      </summary>
                      <ProductTiles
                        products={products}
                        className="grid grid-cols-2 gap-x-3 gap-y-5 pb-6 sm:grid-cols-3 sm:gap-x-4"
                        imageClassName="aspect-square"
                        sizes="(min-width: 640px) 45vw, 68vw"
                        eager={open}
                      />
                    </details>
                  ) : (
                    <NavLink href={item.href} exact={item.exact} className={topLinkClass}>
                      {item.label}
                    </NavLink>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-3 text-[0.9375rem]">
            <a
              href={contact.phoneHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3"
            >
              <IconWhatsApp className="text-olive" /> {contact.phone}
            </a>
            <a href={`mailto:${contact.email}`} className="flex items-center gap-3">
              <IconMail className="text-olive" /> {contact.email}
            </a>
            <a
              href={contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3"
            >
              <IconWhatsApp className="text-olive" /> WhatsApp
            </a>
            <div className="flex items-center justify-between gap-4 pt-4">
              {children}
              <Link href={cta.href} className={buttonClass({ className: "flex-1" })}>
                {cta.label}
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
}
