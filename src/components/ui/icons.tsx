import type { SVGProps } from "react";

/**
 * Hand-rolled SVGs instead of an icon package: these are the only glyphs the
 * page needs, they inherit `currentColor`, and nothing reaches the JS bundle.
 */

export function ChevronRightIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <path d="m9 5 7 7-7 7" />
    </svg>
  );
}

export function PlayIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M8 5.14v13.72a1 1 0 0 0 1.54.84l10.29-6.86a1 1 0 0 0 0-1.68L9.54 4.3A1 1 0 0 0 8 5.14Z" />
    </svg>
  );
}

export function SparkleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M9.2 2.8c.2-.6 1-.6 1.2 0l1.3 3.6a3 3 0 0 0 1.8 1.8l3.6 1.3c.6.2.6 1 0 1.2l-3.6 1.3a3 3 0 0 0-1.8 1.8l-1.3 3.6c-.2.6-1 .6-1.2 0l-1.3-3.6a3 3 0 0 0-1.8-1.8L2.5 10.7c-.6-.2-.6-1 0-1.2l3.6-1.3a3 3 0 0 0 1.8-1.8L9.2 2.8Z" />
      <path d="M18.1 3.1c.1-.4.7-.4.8 0l.4 1.2c.1.3.3.5.6.6l1.2.4c.4.1.4.7 0 .8l-1.2.4a1 1 0 0 0-.6.6l-.4 1.2c-.1.4-.7.4-.8 0l-.4-1.2a1 1 0 0 0-.6-.6l-1.2-.4c-.4-.1-.4-.7 0-.8l1.2-.4a1 1 0 0 0 .6-.6l.4-1.2Z" />
      <path d="M17.6 16.5c.1-.4.7-.4.8 0l.3 1c.1.2.3.4.5.5l1 .3c.4.1.4.7 0 .8l-1 .3a1 1 0 0 0-.5.5l-.3 1c-.1.4-.7.4-.8 0l-.3-1a1 1 0 0 0-.5-.5l-1-.3c-.4-.1-.4-.7 0-.8l1-.3a1 1 0 0 0 .5-.5l.3-1Z" />
    </svg>
  );
}

/** Pillar 1 — an "Ai" chip, matching the badge in the design. */
export function IntelligenceIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...props}>
      <rect x="1.5" y="1.5" width="21" height="21" rx="4" fill="currentColor" />
      <text
        x="12"
        y="12.4"
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily="inherit"
        fontSize="11.5"
        fontWeight="700"
        fill="#9af151"
      >
        Ai
      </text>
    </svg>
  );
}

/** Pillar 2 — spray bottle with a leaf: chemical-free steam. */
export function SprayIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M10.1 1.6a1 1 0 0 0-1 1v.7H8.4a1.6 1.6 0 0 0-1.6 1.6v1.7a1 1 0 0 0 1 1h4.7a1 1 0 0 0 1-1V4.9a1.6 1.6 0 0 0-1.6-1.6h-.7V2.6a1 1 0 0 0-1-1h-.1Z" />
      <path d="M8.6 8.6a1 1 0 0 0-.9.5l-2.4 4.3a5.7 5.7 0 0 0-.7 2.8v3.4a2.8 2.8 0 0 0 2.8 2.8h7.2a2.8 2.8 0 0 0 2.8-2.8v-3.4c0-1-.2-2-.7-2.8L14.3 9a1 1 0 0 0-.9-.5H8.6Zm5.9 5.2c.4-.1.7.2.6.6a5 5 0 0 1-1.5 2.8 3.4 3.4 0 0 1-3.7.7 1 1 0 0 1-.4-1.5 5 5 0 0 1 2.3-1.8c.9-.4 1.9-.6 2.7-.8Z" />
    </svg>
  );
}

/** Pillar 3 — cable connector: connected operations. */
export function ConnectorIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...props}>
      {/* Built upright, then rotated once, so the diagonal stays true. */}
      <g transform="rotate(-45 12 12)">
        <path
          d="M16.4 10.2h3.6M16.4 13.8h3.6M6.2 12H2.4"
          stroke="currentColor"
          strokeWidth={1.9}
          strokeLinecap="round"
          fill="none"
        />
        <rect x="5.9" y="7.4" width="6.6" height="9.2" rx="1.9" fill="currentColor" />
        <rect x="12.1" y="8.8" width="4.7" height="6.4" rx="1.3" fill="currentColor" />
      </g>
    </svg>
  );
}

/** Pillar 4 — meshed gears: industry-ready reliability. */
export function CogsIcon(props: SVGProps<SVGSVGElement>) {
  const gear = (cx: number, cy: number, r: number, teeth: number) => (
    <>
      {Array.from({ length: teeth }, (_, i) => (
        <rect
          key={i}
          x={cx - r * 0.19}
          y={cy - r - r * 0.3}
          width={r * 0.38}
          height={r * 0.62}
          rx={r * 0.12}
          transform={`rotate(${(360 / teeth) * i} ${cx} ${cy})`}
        />
      ))}
      <circle
        cx={cx}
        cy={cy}
        r={r * 0.6}
        fill="none"
        stroke="currentColor"
        strokeWidth={r * 0.46}
      />
    </>
  );

  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      {gear(16.6, 7.2, 4.6, 7)}
      {gear(9.3, 15, 6.4, 8)}
    </svg>
  );
}

/* ---- Contact page ------------------------------------------------------- */

export function ChatIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="M4 5.5h16a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5H9.5L5 20.5V16.5H4A1.5 1.5 0 0 1 2.5 15V7A1.5 1.5 0 0 1 4 5.5Z" />
      <path d="M7 9.5h10M7 12.5h6" />
    </svg>
  );
}

export function CartIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="M2.5 3.5h2.2l2.1 10.4a1.6 1.6 0 0 0 1.6 1.3h8.4a1.6 1.6 0 0 0 1.6-1.2l1.6-6.5H6" />
      <circle cx="9" cy="20" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="17.5" cy="20" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function LeafIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="M20 4c1 6.4-1 11-4.6 13.2-3.2 2-7.4 1.4-9.4-1.2-2-2.6-1.2-6.4 1.6-8.3C10.9 5.5 15.6 5.2 20 4Z" />
      <path d="M4 20c2-4.6 5-7.8 9.5-10" />
    </svg>
  );
}

export function StarsIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinejoin="round" aria-hidden {...props}>
      <path d="m12 2.6 1.9 3.9 4.3.6-3.1 3 .7 4.3-3.8-2-3.8 2 .7-4.3-3.1-3 4.3-.6L12 2.6Z" />
      <path d="m5.4 14.6 1.2 2.5 2.7.4-2 1.9.5 2.7-2.4-1.3-2.4 1.3.5-2.7-2-1.9 2.7-.4 1.2-2.5Z" />
      <path d="m18.6 14.6 1.2 2.5 2.7.4-2 1.9.5 2.7-2.4-1.3-2.4 1.3.5-2.7-2-1.9 2.7-.4 1.2-2.5Z" />
    </svg>
  );
}

export function EnvelopeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M2.5 6.6c0-1 .8-1.9 1.9-1.9h15.2c1 0 1.9.8 1.9 1.9v.3l-9.5 5.6L2.5 6.9v-.3Z" />
      <path d="M2.5 9.1v8.3c0 1 .8 1.9 1.9 1.9h15.2c1 0 1.9-.8 1.9-1.9V9.1l-9 5.3a1 1 0 0 1-1 0l-9-5.3Z" />
    </svg>
  );
}

export function PhoneIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M8.1 3c.6 0 1.1.3 1.4.9l1.6 3.3c.3.6.2 1.3-.3 1.7l-1.4 1.3a12.6 12.6 0 0 0 4.4 4.4l1.3-1.4c.4-.5 1.1-.6 1.7-.3l3.3 1.6c.6.3.9.8.9 1.4v2.6c0 1.2-1 2.2-2.2 2A17.8 17.8 0 0 1 3.5 5.2C3.3 4 4.3 3 5.5 3h2.6Z" />
    </svg>
  );
}

export function PinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 2.2a7.6 7.6 0 0 0-7.6 7.6c0 5.4 6.6 11.4 6.9 11.7a1 1 0 0 0 1.4 0c.3-.3 6.9-6.3 6.9-11.7A7.6 7.6 0 0 0 12 2.2Zm0 10.4a2.9 2.9 0 1 1 0-5.8 2.9 2.9 0 0 1 0 5.8Z" />
    </svg>
  );
}

/** Diagonal "opens this article" arrow on the blog cards. */
export function ArrowUpRightIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function ArrowLeftIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <path d="M19 12H5m0 0 6-6m-6 6 6 6" />
    </svg>
  );
}

export function ArrowRightIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <path d="M5 12h14m0 0-6-6m6 6-6 6" />
    </svg>
  );
}

export function ChevronLeftIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <path d="m15 5-7 7 7 7" />
    </svg>
  );
}
