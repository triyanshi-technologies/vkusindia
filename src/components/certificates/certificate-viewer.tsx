"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

import { buttonClass } from "@/components/ui/button";
import { IconClose } from "@/components/ui/icons";

// PDF.js (~300 KB) is fetched only when a certificate is opened.
const PdfPages = dynamic(() => import("./pdf-pages"), { ssr: false });

export interface ViewerLabels {
  view: string;
  close: string;
  loading: string;
  error: string;
  pages: string;
}

/**
 * "View" button + full-screen viewer. No download or print controls and no context
 * menu on the pages; the PDF stays in the site's own viewer.
 */
export function CertificateViewer({ title, pdf, labels }: { title: string; pdf: string; labels: ViewerLabels }) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;
    dialog.showModal();
    // The modal does not stop the page behind it from scrolling.
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [open]);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={buttonClass({ variant: "outline" })}>
        {labels.view}
      </button>

      {open && (
        <dialog
          ref={dialogRef}
          aria-label={title}
          onClose={() => setOpen(false)}
          onContextMenu={(event) => event.preventDefault()}
          className="fixed inset-0 m-0 size-full max-h-none max-w-none bg-ink/95 p-0 text-paper backdrop:bg-ink/80"
        >
          <div className="flex h-full flex-col">
            <header className="flex shrink-0 items-center justify-between gap-4 border-b border-paper/10 px-4 py-3 sm:px-6">
              <h2 className="min-w-0 truncate font-serif text-lg sm:text-xl">{title}</h2>
              <button
                type="button"
                aria-label={labels.close}
                onClick={() => dialogRef.current?.close()}
                className="grid size-11 shrink-0 place-items-center rounded-full border border-paper/20 text-xl transition-colors hover:border-leaf hover:bg-leaf hover:text-ink"
              >
                <IconClose />
              </button>
            </header>
            <div className="flex-1 overflow-y-auto overscroll-contain">
              <div className="mx-auto max-w-3xl px-4 py-6 select-none sm:px-6">
                <PdfPages url={pdf} title={title} labels={labels} />
              </div>
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}
