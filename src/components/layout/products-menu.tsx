"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type FocusEvent, type MouseEvent } from "react";

import type { CmsImage as CmsImageData } from "@/content/types";
import { CmsImage } from "@/components/ui/cms-image";
import { Container } from "@/components/ui/container";
import { IconChevronDown } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export interface MenuProduct {
  label: string;
  href: string;
  image: CmsImageData;
}

/**
 * Photo tiles with the name underneath: one row on desktop, a grid in the mobile menu.
 * The 3:2 photos are cropped into taller tiles, so `sizes` must give the drawn photo
 * width (tile height x 1.5), not the tile width, or the browser picks a too-small file.
 */
export function ProductTiles({
  products,
  className,
  imageClassName,
  sizes,
  eager = false,
}: {
  products: MenuProduct[];
  className?: string;
  imageClassName?: string;
  sizes: string;
  eager?: boolean;
}) {
  return (
    <ul className={className}>
      {products.map((product) => (
        <li key={product.href}>
          <Link href={product.href} className="group/tile block">
            <span className={cn("relative block overflow-hidden rounded-2xl border border-line bg-mist transition-colors duration-300 group-hover/tile:border-leaf", imageClassName)}>
              <CmsImage
                image={product.image}
                alt=""
                fill
                sizes={sizes}
                blur={false}
                loading={eager ? "eager" : "lazy"}
                className="object-cover transition-transform duration-500 ease-soft group-hover/tile:scale-105"
              />
            </span>
            <span className="mt-3 block text-[0.8125rem] leading-snug font-medium tracking-[0.06em] text-ink uppercase transition-colors group-hover/tile:text-olive">
              {product.label}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

interface ProductsMenuProps {
  label: string;
  /** Prefix of product page URLs, for the active state. */
  href: string;
  products: MenuProduct[];
}

/** Desktop dropdown of product tiles: opens by click or keyboard, closes on outside click, Escape, blur, or navigation. */
export function ProductsMenu({ label, href, products }: ProductsMenuProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const pathname = usePathname();
  const rootRef = useRef<HTMLLIElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const active = pathname.startsWith(`${href}/`);

  useEffect(() => {
    if (!open) return;
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [open]);

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  const onBlur = (event: FocusEvent<HTMLLIElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
  };

  const onPanelClick = (event: MouseEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("a")) close();
  };

  return (
    <li
      ref={rootRef}
      className="flex h-full items-center"
      onBlur={onBlur}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.stopPropagation();
          close();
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
        className="flex h-full items-center gap-1 whitespace-nowrap px-2 text-sm font-medium text-ink transition-colors hover:text-olive aria-[current=page]:text-olive xl:px-4 xl:text-[0.9375rem]"
      >
        {label}
        <IconChevronDown className={cn("text-sm transition-transform duration-200", open && "rotate-180")} />
      </button>

      <div
        id={panelId}
        onClick={onPanelClick}
        className={cn(
          "absolute inset-x-0 top-full z-50 border-b border-line bg-paper shadow-[0_24px_40px_-24px_rgb(34_34_34/0.18)] transition-[opacity,visibility] duration-200",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <Container className="py-6 xl:py-8">
          <ProductTiles
            products={products}
            className="grid grid-cols-6 gap-4 xl:gap-6"
            imageClassName="aspect-[4/5]"
            sizes="(min-width: 1344px) 380px, 29vw"
          />
        </Container>
      </div>
    </li>
  );
}
