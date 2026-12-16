import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function Stroke({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export const IconArrowRight = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Stroke>
);

export const IconArrowUpRight = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M7 17 17 7M8 7h9v9" />
  </Stroke>
);

export const IconChevronDown = (p: IconProps) => (
  <Stroke {...p}>
    <path d="m6 9 6 6 6-6" />
  </Stroke>
);

export const IconPhone = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M21 16.5v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 3.1 3.7 2 2 0 0 1 5.1 1.5h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L9.1 9.4a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2.1Z" />
  </Stroke>
);

export const IconMail = (p: IconProps) => (
  <Stroke {...p}>
    <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
    <path d="m3 6.5 9 6.5 9-6.5" />
  </Stroke>
);

export const IconPin = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M12 21.5s-7-6.1-7-11.7a7 7 0 0 1 14 0c0 5.6-7 11.7-7 11.7Z" />
    <circle cx="12" cy="9.8" r="2.6" />
  </Stroke>
);

export const IconMenu = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M4 7h16M4 12h16M4 17h10" />
  </Stroke>
);

export const IconClose = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Stroke>
);

export const IconCheck = (p: IconProps) => (
  <Stroke {...p}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </Stroke>
);

export const IconLeaf = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M5 19.5C5 11 10 5 20 4c-.6 9.6-6.4 15.5-15 15.5Z" />
    <path d="M5 19.5 13 11.5" />
  </Stroke>
);

export const IconCup = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M4 10h13v4a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6v-4Z" />
    <path d="M17 11.5h1.5a2.5 2.5 0 0 1 0 5H16.6M8.5 3.5v3M12.5 3.5v3" />
  </Stroke>
);

export const IconNoCaffeine = (p: IconProps) => (
  <Stroke {...p}>
    <ellipse cx="12" cy="12" rx="5.2" ry="7.8" transform="rotate(35 12 12)" />
    <path d="M9.2 16.4c.4-3.6 5.2-5.2 5.6-8.8M3.5 3.5l17 17" />
  </Stroke>
);

export const IconBread = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M5 11.5a3.5 3.5 0 0 1 .5-7c1.6 0 2.6.6 3.3 1.4.9-.9 2.1-1.4 3.2-1.4s2.3.5 3.2 1.4c.7-.8 1.7-1.4 3.3-1.4a3.5 3.5 0 0 1 .5 7V19a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19v-7.5Z" />
    <path d="M9.5 10v4M14.5 10v4" />
  </Stroke>
);

export const IconCupcake = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M5 12.5h14l-1.6 7.2a1.5 1.5 0 0 1-1.5 1.3H8.1a1.5 1.5 0 0 1-1.5-1.3L5 12.5Z" />
    <path d="M10 12.5 9.4 21M14 12.5l.6 8.5" />
    <path d="M5 12.5A3 3 0 0 1 7.4 8a4.6 4.6 0 0 1 9.2 0 3 3 0 0 1 2.4 4.5" />
    <path d="M12 3.4V2.5" />
  </Stroke>
);

export const IconChocolate = (p: IconProps) => (
  <Stroke {...p}>
    <rect x="5" y="3" width="14" height="18" rx="2" />
    <path d="M5 9h14M5 15h14M12 3v18" />
  </Stroke>
);

export const IconSprout = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M12 21v-9" />
    <path d="M12 12c0-4-2.9-6.5-7-6.5 0 4 2.9 6.5 7 6.5Z" />
    <path d="M12 10c0-3.5 2.6-6 6.5-6 0 3.6-2.6 6-6.5 6Z" />
  </Stroke>
);

export const IconWheatOff = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M12 21.5v-11" />
    <path d="M12 10.5C9.9 10.1 8.6 8.6 8.6 6.6c2.1.4 3.4 1.9 3.4 3.9Zm0 0c2.1-.4 3.4-1.9 3.4-3.9-2.1.4-3.4 1.9-3.4 3.9Z" />
    <path d="M12 15.5c-2.1-.4-3.4-1.9-3.4-3.9 2.1.4 3.4 1.9 3.4 3.9Zm0 0c2.1-.4 3.4-1.9 3.4-3.9-2.1.4-3.4 1.9-3.4 3.9Z" />
    <path d="M12 6.4c-.9-.9-1.1-2.2-.5-3.6 1 .9 1.2 2.2.5 3.6Z" />
    <path d="M3.5 3.5l17 17" />
  </Stroke>
);

/* Packaging variants: powder heap, granules, cube, single-serve stick, liquid drop. */
export const IconPowder = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M2.5 18.5h19M4 18.5c1.6-4.6 4.6-8 8-8s6.4 3.4 8 8" />
    <path d="M9 14.5h.01M12 13h.01M15 14.5h.01M12 16h.01" />
  </Stroke>
);

export const IconGranules = (p: IconProps) => (
  <Stroke {...p}>
    <circle cx="8" cy="9" r="3.2" />
    <circle cx="16" cy="8" r="3" />
    <circle cx="12" cy="16" r="3.4" />
  </Stroke>
);

export const IconCube = (p: IconProps) => (
  <Stroke {...p}>
    <path d="m12 2.8 8.2 4.6v9.2L12 21.2l-8.2-4.6V7.4L12 2.8Z" />
    <path d="m3.8 7.4 8.2 4.6 8.2-4.6M12 12v9.2" />
  </Stroke>
);

export const IconSachet = (p: IconProps) => (
  <Stroke {...p}>
    <path d="m15.5 2.5 6 6-12 12a1.4 1.4 0 0 1-2 0l-4-4a1.4 1.4 0 0 1 0-2l12-12Z" />
    <path d="m13.5 4.5 6 6M7 13l4 4" />
  </Stroke>
);

export const IconDrop = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M12 2.8s6.5 7 6.5 11.7a6.5 6.5 0 0 1-13 0C5.5 9.8 12 2.8 12 2.8Z" />
    <path d="M9 15a3 3 0 0 0 2.5 2.8" />
  </Stroke>
);

export const IconSun = (p: IconProps) => (
  <Stroke {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
  </Stroke>
);

export const IconFlame = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M12 21.5c-3.9 0-6.5-2.6-6.5-6.2 0-3.9 3.3-5.9 3.9-10.3 2.7 1.5 3.7 4.4 3.5 6.3 1-.6 1.6-1.6 1.8-2.8 2 1.6 3.8 4.1 3.8 6.8 0 3.6-2.6 6.2-6.5 6.2Z" />
    <path d="M12 21.5c-1.6 0-2.7-1.1-2.7-2.6 0-1.7 1.4-2.5 2.7-4.1 1.3 1.6 2.7 2.4 2.7 4.1 0 1.5-1.1 2.6-2.7 2.6Z" />
  </Stroke>
);

export const IconGlobe = (p: IconProps) => (
  <Stroke {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.4 2.6 3.7 5.6 3.7 9s-1.3 6.4-3.7 9c-2.4-2.6-3.7-5.6-3.7-9S9.6 5.6 12 3Z" />
  </Stroke>
);

/** Document with a seal - certificates. */
export const IconCertificate = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M14 21H6.5A1.5 1.5 0 0 1 5 19.5v-15A1.5 1.5 0 0 1 6.5 3h11A1.5 1.5 0 0 1 19 4.5V10" />
    <path d="M8.5 7.5h7M8.5 11h4" />
    <circle cx="17.5" cy="15" r="2.5" />
    <path d="m16 17.2-.8 3.8 2.3-1.2 2.3 1.2-.8-3.8" />
  </Stroke>
);

export const IconUser = (p: IconProps) => (
  <Stroke {...p}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c1.3-4 4.4-6 8-6s6.7 2 8 6" />
  </Stroke>
);

/** WhatsApp glyph (Simple Icons, CC0). */
export const IconWhatsApp = (p: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
    {...p}
  >
    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.47-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.27-.2-.57-.35m-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9a11.82 11.82 0 0 0-3.48-8.41Z" />
  </svg>
);
