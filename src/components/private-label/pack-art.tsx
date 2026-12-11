import type { ReactNode } from "react";

import type { PackagingId } from "@/content/private-label";
import { cn } from "@/lib/utils";

export type ArtKind = PackagingId;

const BROWN = "#7a5534";

/** Decorative pack illustrations; `label` is printed where the customer's brand would go. */
export function PackArt({ kind, label, className }: { kind: ArtKind; label: string; className?: string }) {
  return (
    <svg viewBox="0 0 200 160" aria-hidden="true" focusable="false" className={cn("h-full w-auto", className)}>
      <ellipse cx="100" cy="142" rx="50" ry="5" fill="var(--color-ink)" opacity="0.08" />
      {ART[kind](label)}
    </svg>
  );
}

function BrandLabel({ x, y, width, label }: { x: number; y: number; width: number; label: string }) {
  return (
    <g>
      <rect x={x} y={y} width={width} height="34" rx="4" fill="var(--color-paper)" />
      <path
        d={`M${x + width / 2 - 4} ${y + 13}c0-5 4-8 8-8 0 5-3 8-8 8Z`}
        fill="var(--color-leaf)"
      />
      <text
        x={x + width / 2}
        y={y + 26}
        textAnchor="middle"
        fontSize="7.5"
        fontWeight="600"
        fill="var(--color-ink)"
        style={{ fontFamily: "inherit" }}
      >
        {label}
      </text>
    </g>
  );
}

const ART: Record<ArtKind, (label: string) => ReactNode> = {
  pouch: (label) => (
    <>
      <path d="M68 28h64l4 104q-36 10-72 0Z" fill="var(--color-olive)" />
      <path d="M68 28h64v8H68Z" fill="var(--color-ink)" opacity="0.18" />
      <path d="M71 44h58" stroke="var(--color-paper)" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="3 2" />
      <path d="M68 52l3 2-3 2" stroke="var(--color-paper)" strokeOpacity="0.5" fill="none" />
      <BrandLabel x={74} y={66} width={52} label={label} />
      <path d="M66 120q34 9 68 0" stroke="var(--color-ink)" strokeOpacity="0.15" fill="none" />
    </>
  ),
  jar: (label) => (
    <>
      <rect x="70" y="26" width="60" height="18" rx="4" fill="var(--color-ink)" />
      <rect x="70" y="40" width="60" height="4" fill="var(--color-paper)" opacity="0.15" />
      <rect x="64" y="46" width="72" height="90" rx="12" fill="var(--color-paper)" stroke="var(--color-line)" strokeWidth="2" />
      <rect x="68" y="62" width="64" height="70" rx="9" fill={BROWN} />
      <rect x="64" y="76" width="72" height="40" fill="var(--color-leaf)" />
      <BrandLabel x={74} y={79} width={52} label={label} />
      <path d="M72 54v8" stroke="var(--color-ink)" strokeOpacity="0.12" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  carton: (label) => (
    <>
      <path d="M60 58l30-14 60 12-30 14Z" fill="var(--color-leaf)" />
      <g transform="translate(120 70) skewY(-25)">
        <rect width="30" height="66" fill="color-mix(in oklab, var(--color-olive) 75%, black)" />
      </g>
      <g transform="translate(60 58) skewY(11.31)">
        <rect width="60" height="66" fill="var(--color-olive)" />
        <BrandLabel x={6} y={16} width={48} label={label} />
      </g>
      <path d="M90 44l60 12" stroke="var(--color-paper)" strokeOpacity="0.4" />
    </>
  ),
  bulk: (label) => (
    <>
      <path d="M62 38q38-8 76 0l6 92q-44 10-88 0Z" fill="#eef0e6" stroke="var(--color-line)" strokeWidth="2" />
      <path d="M64 48q36-7 72 0" stroke="var(--color-muted)" strokeWidth="1.5" strokeDasharray="3 3" fill="none" />
      <path d="M86 30q14-6 28 0l-2 9q-12-4-24 0Z" fill="var(--color-muted)" opacity="0.5" />
      {[70, 82, 94, 106, 118, 130].map((x) => (
        <path key={x} d={`M${x} 54v68`} stroke="var(--color-ink)" strokeOpacity="0.05" />
      ))}
      <text x="100" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--color-olive)" style={{ fontFamily: "inherit" }}>
        HDPE
      </text>
      <BrandLabel x={72} y={80} width={56} label={label} />
    </>
  ),
};
