"use client";

import {
  getDocument,
  GlobalWorkerOptions,
  type PDFDocumentProxy,
  type PDFPageProxy,
  type RenderTask,
} from "pdfjs-dist";
import { useEffect, useRef, useState } from "react";

// Bundled with the viewer chunk, so PDF.js only loads when a certificate is opened.
GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();

interface PdfPagesProps {
  url: string;
  title: string;
  labels: { loading: string; error: string; pages: string };
}

/** All pages of a PDF as canvases, each drawn only once it nears the screen. */
export default function PdfPages({ url, title, labels }: PdfPagesProps) {
  const [doc, setDoc] = useState<PDFDocumentProxy | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const task = getDocument({ url });
    task.promise.then(setDoc, () => setFailed(true));
    return () => void task.destroy();
  }, [url]);

  if (failed) return <p className="py-20 text-center text-paper/80">{labels.error}</p>;
  if (!doc) {
    return (
      <p role="status" className="py-20 text-center text-paper/70">
        {labels.loading}
      </p>
    );
  }

  return (
    <>
      <p className="mb-4 text-sm text-paper/60">{labels.pages.replace("{n}", String(doc.numPages))}</p>
      <div className="space-y-4">
        {Array.from({ length: doc.numPages }, (_, i) => (
          <PdfPage key={i} doc={doc} number={i + 1} label={`${title} - ${i + 1}`} />
        ))}
      </div>
    </>
  );
}

function PdfPage({ doc, number, label }: { doc: PDFDocumentProxy; number: number; label: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // A4 until the real page size is known, so the scroll height barely shifts.
  const [ratio, setRatio] = useState(Math.SQRT2);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    let page: PDFPageProxy | undefined;
    let task: RenderTask | undefined;
    let visible = false;
    let drawnWidth = 0;
    let alive = true;

    const pageReady = doc.getPage(number).then((p) => {
      page = p;
      const { width, height } = p.getViewport({ scale: 1 });
      if (alive) setRatio(height / width);
    });

    // Draws at the wrapper's width × screen density (capped at 2× to keep memory low).
    const draw = async () => {
      await pageReady;
      const width = wrap.clientWidth;
      if (!alive || !page || !visible || !width || width === drawnWidth) return;
      drawnWidth = width;
      const base = page.getViewport({ scale: 1 });
      const viewport = page.getViewport({ scale: (width / base.width) * Math.min(devicePixelRatio, 2) });
      task?.cancel();
      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      task = page.render({ canvas, viewport });
      await task.promise.catch(() => {}); // cancelled by a newer draw
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = !!entry?.isIntersecting;
        void draw();
      },
      { rootMargin: "100% 0px" },
    );
    const ro = new ResizeObserver(() => void draw());
    io.observe(wrap);
    ro.observe(wrap);

    return () => {
      alive = false;
      io.disconnect();
      ro.disconnect();
      task?.cancel();
      page?.cleanup();
    };
  }, [doc, number]);

  return (
    <div ref={wrapRef} className="overflow-hidden rounded-lg bg-paper shadow-lg" style={{ aspectRatio: `1 / ${ratio}` }}>
      <canvas ref={canvasRef} role="img" aria-label={label} className="block size-full" />
    </div>
  );
}
