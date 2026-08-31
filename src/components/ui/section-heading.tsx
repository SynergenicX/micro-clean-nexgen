import type { ReactNode } from "react";
import { SparkleIcon } from "@/components/ui/icons";

type Tone = "light" | "dark";
type HighlightTone = "green" | "danger" | "lime";

const highlightTones: Record<HighlightTone, string> = {
  green: "bg-surface-muted text-brand-green",
  danger: "bg-white text-error",
  lime: "bg-white/12 text-brand-lime",
};

/**
 * The eyebrow pill + headline pairing that opens almost every section. The
 * emphasised fragment sits in its own tinted chip, exactly as drawn.
 */
export function SectionHeading({
  eyebrow,
  lead,
  highlight,
  highlightTone = "green",
  highlightFirst = false,
  align = "center",
  tone = "light",
  headingId,
  headingClassName = "",
  children,
}: {
  eyebrow: string;
  lead: string;
  /** Optional fragment rendered in a tinted chip. */
  highlight?: string;
  highlightTone?: HighlightTone;
  /** Put the chip before the plain text instead of after. */
  highlightFirst?: boolean;
  align?: "center" | "left";
  tone?: Tone;
  headingId?: string;
  /** Extra classes for the h2 — used where a section colours its headline. */
  headingClassName?: string;
  children?: ReactNode;
}) {
  const dark = tone === "dark";

  const chip = highlight ? (
    <span
      className={`inline-block rounded-lg px-3 leading-[1.25] lg:px-4 ${highlightTones[highlightTone]}`}
    >
      {highlight}
    </span>
  ) : null;

  return (
    <div className={align === "center" ? "text-center" : ""}>
      <span
        className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 ${
          dark
            ? "border border-brand-green/45 bg-brand-lime/8"
            : "border border-grey-5 bg-white shadow-[0_1px_2px_rgb(0_0_0/0.04)]"
        }`}
      >
        <SparkleIcon className="size-4 text-brand-green" />
        <span
          className={`text-[13px] font-semibold tracking-[0.08em] uppercase ${
            dark ? "text-white" : "text-grey-3"
          }`}
        >
          {eyebrow}
        </span>
      </span>

      <h2
        id={headingId}
        className={`mt-6 text-[28px] leading-[1.18] font-bold tracking-[-0.01em] sm:text-[36px] lg:text-[44px] ${
          dark ? "text-white" : "text-black-2"
        } ${headingClassName}`}
      >
        {highlightFirst ? (
          <>
            {chip} {lead}
          </>
        ) : (
          <>
            {lead} {chip}
          </>
        )}
      </h2>

      {children}
    </div>
  );
}
