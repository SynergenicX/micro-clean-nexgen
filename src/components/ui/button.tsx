import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "solid" | "solidLime" | "lime" | "outlineLime" | "outline";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-btn text-[15px] font-semibold whitespace-nowrap transition-colors duration-200 sm:text-base";

const variants: Record<Variant, string> = {
  /** Dark green plate, white label — used inside light cards. */
  solid: "bg-brand-primary text-white hover:bg-[#0d2b24]",
  /** Dark green plate, lime label — the hero + header call to action. */
  solidLime: "bg-brand-primary text-brand-lime hover:bg-[#0d2b24]",
  /** Lime plate, dark label — the primary action on dark and grey grounds. */
  lime: "bg-brand-lime text-black-3 hover:bg-[#8ae63f]",
  /** White plate, lime hairline — hero secondary action. */
  outlineLime:
    "border border-brand-lime bg-white text-black-2 hover:bg-brand-lime/10",
  /** White plate, neutral hairline — quiet tertiary action. */
  outline: "border border-grey-5 bg-white text-black-2 hover:bg-surface-muted",
};

const sizes = {
  md: "h-11 px-5 sm:h-12 sm:px-6",
  sm: "h-10 px-4 sm:h-11 sm:px-5",
} as const;

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: Variant;
  size?: keyof typeof sizes;
  children: ReactNode;
};

export function ButtonLink({
  variant = "solid",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Link>
  );
}
