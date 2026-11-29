import type { ReactNode } from "react";
import { shell } from "@/lib/content";
import { Eyebrow } from "@/components/ui/eyebrow";

/* Faint particles on the plate, as drawn. Fixed positions so the server and
   client render identical markup. */
const dots = [
  { left: "2%", top: "8%", delay: "0s" },
  { left: "6%", top: "12%", delay: "1.4s" },
  { left: "11%", top: "22%", delay: "2.6s" },
  { left: "86%", top: "10%", delay: "0.8s" },
  { left: "93%", top: "18%", delay: "2s" },
  { left: "97%", top: "28%", delay: "3.2s" },
];

/**
 * The gridded light plate that opens the inner pages: eyebrow, h1, lead copy
 * and actions, centred. The grid fades out towards the bottom edge exactly as
 * in the design.
 */
export function HeroPlate({
  eyebrow,
  title,
  headingId,
  children,
  actions,
}: {
  eyebrow: string;
  title: string;
  headingId: string;
  children: ReactNode;
  actions: ReactNode;
}) {
  return (
    <section aria-labelledby={headingId} className="pt-6 sm:pt-10 lg:pt-20">
      <div className={shell}>
        <div className="relative isolate overflow-hidden rounded-panel bg-surface-panel px-5 py-14 text-center sm:px-12 lg:py-[48px] lg:pb-[72px]">
          <div
            aria-hidden
            className="grid-lines-light absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black_45%,transparent_95%)]"
          />
          <div aria-hidden className="absolute inset-0 -z-10">
            {dots.map((d) => (
              <span
                key={`${d.left}-${d.top}`}
                className="drift absolute size-1 rounded-full bg-white shadow-[0_0_6px_rgb(255_255_255/0.9)]"
                style={{ left: d.left, top: d.top, animationDelay: d.delay }}
              />
            ))}
          </div>

          <div className="reveal">
            <Eyebrow variant="outlined">{eyebrow}</Eyebrow>
          </div>
          <h1
            id={headingId}
            className="reveal mx-auto mt-7 max-w-[1120px] text-[32px] leading-[1.15] font-bold tracking-[-0.02em] text-grey-1 sm:text-[42px] lg:text-[44px] xl:text-[48px]"
          >
            {title}
          </h1>
          <div className="reveal mx-auto mt-6 max-w-[700px] space-y-5 text-[16px] leading-[1.65] text-grey-2 sm:text-[17px]">
            {children}
          </div>
          <div className="reveal mt-9 flex flex-wrap justify-center gap-3 sm:gap-7">
            {actions}
          </div>
        </div>
      </div>
    </section>
  );
}
