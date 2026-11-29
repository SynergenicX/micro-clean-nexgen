import type { ReactNode } from "react";
import Link from "next/link";
import { shell } from "@/lib/content";
import { ChevronRightIcon } from "@/components/ui/icons";

const button =
  "group inline-flex h-12 items-center justify-center gap-2.5 rounded-btn px-6 text-base font-semibold whitespace-nowrap transition-colors duration-200";

type Action = { label: string; href: string };

/**
 * The aurora call-to-action panel that closes each page. `mesh` picks the
 * aurora utility from globals.css (cta-mesh, cta-mesh-teal, -violet, …).
 */
export function ClosingCta({
  mesh,
  headingId,
  kicker,
  title,
  children,
  primary,
  secondary,
}: {
  mesh: string;
  headingId: string;
  kicker?: string;
  title: ReactNode;
  children: ReactNode;
  primary: Action;
  secondary?: Action;
}) {
  return (
    <section
      id="contact"
      aria-labelledby={headingId}
      className="defer-paint py-14 sm:py-20 lg:[--defer-h:420px]"
    >
      <div className={shell}>
        <div
          className={`reveal ${mesh} rounded-panel px-6 py-14 text-center shadow-[0_24px_60px_-30px_rgb(64_51_255/0.18)] sm:px-12 lg:py-[84px]`}
        >
          {kicker && (
            <p className="mb-5 font-mono text-[13px] tracking-[0.08em] text-white uppercase sm:text-[16px]">
              {kicker}
            </p>
          )}
          <h2
            id={headingId}
            className="mx-auto max-w-[1040px] text-[32px] leading-[1.15] font-medium tracking-[-0.02em] text-white sm:text-[44px] lg:text-[60px]"
          >
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-[900px] text-[17px] leading-[1.55] text-white sm:text-[20px] lg:text-[24px]">
            {children}
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link
              href={primary.href}
              className={`${button} bg-brand-lime text-black-3 hover:bg-[#8ae63f]`}
            >
              {primary.label}
              <ChevronRightIcon className="size-[18px] transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
            {secondary && (
              <Link
                href={secondary.href}
                className={`${button} border-2 border-brand-lime text-brand-lime hover:bg-brand-lime/12`}
              >
                {secondary.label}
                <ChevronRightIcon className="size-[18px] transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
