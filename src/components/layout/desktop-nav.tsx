"use client";

import { usePathname } from "next/navigation";
import { useEffect, useId, useLayoutEffect, useRef, useState, type FocusEvent } from "react";

import { IconChevronDown } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

import { NavLink } from "./nav-link";
import { ProductsMenu, type MenuProduct } from "./products-menu";

export interface NavItem {
  href: string;
  label: string;
  exact?: boolean;
}

interface DesktopNavProps {
  items: NavItem[];
  /** The item that opens the product tiles instead of linking; it never moves into "More". */
  productsHref: string;
  products: MenuProduct[];
  labels: { nav: string; more: string };
}

const itemClass =
  "flex h-full items-center gap-1 whitespace-nowrap px-2 text-sm font-medium text-ink transition-colors hover:text-olive aria-[current=page]:text-olive aria-expanded:text-olive xl:px-4 xl:text-[0.9375rem]";

const isActive = (pathname: string, { href, exact }: NavItem) =>
  exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

/**
 * Desktop bar (lg+). Items that don't fit the space left between the logo and the actions
 * move, from the end, into a "More" dropdown. Until measured, overflow is clipped, never overlapping.
 */
export function DesktopNav({ items, productsHref, products, labels }: DesktopNavProps) {
  const navRef = useRef<HTMLElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(items.length);

  useLayoutEffect(() => {
    const nav = navRef.current;
    const measure = measureRef.current;
    if (!nav || !measure) return;

    const fit = () => {
      if (!nav.clientWidth) return; // hidden below lg
      const widths = [...measure.children].map((child) => child.getBoundingClientRect().width);
      const more = widths.pop() ?? 0;
      const available = nav.clientWidth;
      let used = widths.reduce((sum, width) => sum + width, 0);
      let count = widths.length;
      if (used > available) {
        while (count > 0 && used + more > available) used -= widths[--count]!;
      }
      // "Products" has no page of its own, so it always stays in the bar.
      setVisible(Math.max(count, items.findIndex((item) => item.href === productsHref) + 1));
    };

    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(nav);
    observer.observe(measure);
    return () => observer.disconnect();
  }, [items, productsHref]);

  const shown = items.slice(0, visible);
  const overflow = items.slice(visible);

  return (
    <nav ref={navRef} aria-label={labels.nav} className="ml-1 hidden h-full min-w-0 flex-1 overflow-x-clip lg:block xl:ml-4">
      <ul className="flex h-full items-center">
        {shown.map((item) =>
          item.href === productsHref ? (
            <ProductsMenu
              key={item.href}
              label={item.label}
              href={item.href}
              products={products}
            />
          ) : (
            <li key={item.href} className="flex h-full items-center">
              <NavLink href={item.href} exact={item.exact} className={itemClass}>
                {item.label}
              </NavLink>
            </li>
          ),
        )}
        {overflow.length > 0 && <MoreMenu label={labels.more} items={overflow} />}
      </ul>

      {/* Off-screen copy of every item (plus "More") at natural width, for measuring. */}
      <div
        ref={measureRef}
        aria-hidden="true"
        className="pointer-events-none invisible fixed top-0 left-0 flex"
      >
        {items.map((item) => (
          <span key={item.href} className={itemClass}>
            {item.label}
            {item.href === productsHref && <IconChevronDown className="text-sm" />}
          </span>
        ))}
        <span className={itemClass}>
          {labels.more}
          <IconChevronDown className="text-sm" />
        </span>
      </div>
    </nav>
  );
}

/** Dropdown under "More": opens by click or keyboard, closes on outside click, Escape, blur, or a link click. */
function MoreMenu({ label, items }: { label: string; items: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const pathname = usePathname();
  const rootRef = useRef<HTMLLIElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const active = items.some((item) => isActive(pathname, item));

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
      className="relative flex h-full items-center"
      onBlur={onBlur}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.stopPropagation();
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
        aria-current={active ? "page" : undefined}
        className={itemClass}
      >
        {label}
        <IconChevronDown className={cn("text-sm transition-transform duration-200", open && "rotate-180")} />
      </button>

      <ul
        id={panelId}
        className={cn(
          "absolute top-full right-0 z-50 min-w-56 rounded-b-2xl border border-t-0 border-line bg-paper py-2 shadow-[0_24px_40px_-24px_rgb(34_34_34/0.18)] transition-[opacity,visibility] duration-200",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        {items.map((item) => (
          <li key={item.href}>
            <NavLink
              href={item.href}
              exact={item.exact}
              onClick={() => setOpen(false)}
              className="block whitespace-nowrap px-5 py-2.5 text-[0.9375rem] font-medium text-ink transition-colors hover:bg-mist hover:text-olive aria-[current=page]:text-olive"
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </li>
  );
}
