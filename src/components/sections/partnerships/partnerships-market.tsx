import type { SVGProps } from "react";
import Image from "next/image";
import { shell } from "@/lib/content";
import { governmentPilots, validationMilestones } from "@/lib/partnerships";
import { SectionHeading } from "@/components/ui/section-heading";
import { SparkleIcon } from "@/components/ui/icons";

function PillarsIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden {...props}>
      <path d="M3 9.5 16 3l13 6.5V12H3V9.5ZM5 14h4v10H5V14Zm6 0h4v10h-4V14Zm6 0h4v10h-4V14Zm6 0h4v10h-4V14ZM3 26h26v3H3v-3Z" />
    </svg>
  );
}

function DocumentCheckIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden {...props}>
      <path d="M8 2h11l8 8v18a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm10 2v7h7l-7-7Zm4.4 11.6a1.2 1.2 0 0 0-1.7 0l-6.2 6.2-2.9-2.9a1.2 1.2 0 1 0-1.7 1.7l3.7 3.8a1.2 1.2 0 0 0 1.7 0l7.1-7.1a1.2 1.2 0 0 0 0-1.7Z" />
    </svg>
  );
}

function GlobeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden {...props}>
      <path d="M16 2a14 14 0 1 0 0 28 14 14 0 0 0 0-28Zm-1.4 24.9A11 11 0 0 1 5.1 13.7L11 19.6v1.5a3 3 0 0 0 3 3l.6 2.8Zm9.7-3.6A3 3 0 0 0 21.5 21H20v-4.5a1.5 1.5 0 0 0-1.5-1.5H11v-3h3a1.5 1.5 0 0 0 1.5-1.5V7.6H18a3 3 0 0 0 3-3v-.4a11 11 0 0 1 3.3 19.1Z" />
    </svg>
  );
}

const milestoneIcons = { document: DocumentCheckIcon, globe: GlobeIcon };

/** Pill with a softly pulsing status dot. */
function StatusBadge({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-brand-green/25 px-3 py-1 text-[13px] text-white/90">
      <span className="relative flex size-2">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-green opacity-60 motion-reduce:animate-none" />
        <span className="relative inline-flex size-2 rounded-full bg-brand-green" />
      </span>
      {children}
    </span>
  );
}

export function PartnershipsMarket() {
  return (
    <section
      id="market-validation"
      aria-labelledby="market-heading"
      className="defer-paint relative isolate overflow-hidden bg-brand-deep py-16 sm:py-20 lg:[--defer-h:1100px]"
    >
      <div className="grid-lines absolute inset-0 -z-10" aria-hidden />

      <div className={shell}>
        <div className="reveal">
          <SectionHeading
            eyebrow="Market validation"
            lead="Building Momentum Through Real-World Engagement"
            tone="dark"
            headingId="market-heading"
          >
            <p className="mx-auto mt-6 max-w-[800px] text-[16px] leading-[1.65] text-white/90 sm:text-[17px]">
              NexGen is progressing through government validation, commercial
              deployment commitments and international partnerships as it
              moves toward wider market adoption.
            </p>
          </SectionHeading>
        </div>

        {/* Government pilots */}
        <article className="reveal mt-12 grid gap-8 rounded-[24px] bg-black-1 p-6 ring-1 ring-white/10 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,626px)] lg:items-center lg:gap-10 lg:py-6 lg:pr-7 lg:pl-8">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4 lg:max-w-[492px]">
              <PillarsIcon className="size-8 text-brand-green" />
              <StatusBadge>04 Government Pilots</StatusBadge>
            </div>
            <h3 className="mt-4 text-[22px] font-medium text-white sm:text-[24px]">
              FEHD • AFCD • LCSD • HA
            </h3>
            <p className="mt-3 max-w-[480px] text-[16px] leading-[1.55] text-white/80">
              Government pilot engagements supporting real-world validation of
              NexGen’s autonomous hygiene and facility technology.
            </p>
            <hr className="mt-5 w-full max-w-[335px] border-brand-green/70" />
            <p className="mt-4 text-[16px] font-medium text-white">
              Hong Kong • Public-Sector Validation
            </p>
          </div>

          <div className="relative rounded-card bg-[#1c1c1c] p-3 sm:p-3.5">
            <ul className="grid grid-cols-2 gap-3 sm:gap-5">
              {governmentPilots.map(({ src, alt }) => (
                <li
                  key={alt}
                  className="group grid h-[64px] place-items-center rounded-[10px] bg-white px-3 sm:h-[76px]"
                >
                  <Image
                    src={src}
                    alt={alt}
                    sizes="(max-width: 639px) 40vw, 290px"
                    className="h-[52px] w-auto max-w-full object-contain transition-transform sm:h-[68px] duration-500 group-hover:scale-[1.04]"
                  />
                </li>
              ))}
            </ul>
            <SparkleIcon
              aria-hidden
              className="spin-slow pointer-events-none absolute top-1/2 left-1/2 size-10 -translate-x-1/2 -translate-y-1/2 text-brand-green drop-shadow-[0_0_8px_rgb(154_241_81/0.6)]"
            />
          </div>
        </article>

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {validationMilestones.map(({ icon, badge, title, body, caption }) => {
            const Icon = milestoneIcons[icon];
            return (
              <article
                key={title}
                className="reveal group rounded-[24px] bg-black-1 p-6 ring-1 ring-white/10 transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgb(154_241_81/0.35)] sm:p-8 lg:px-[132px] lg:py-[44px]"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <Icon className="size-9 text-brand-green transition-transform duration-500 group-hover:rotate-[-6deg]" />
                  <StatusBadge>{badge}</StatusBadge>
                </div>
                <h3 className="mt-4 text-[22px] font-medium text-white sm:text-[24px]">
                  {title}
                </h3>
                <p className="mt-3 text-[16px] leading-[1.55] text-white/80">
                  {body}
                </p>
                <hr className="mt-5 border-brand-green/70" />
                <p className="mt-4 text-[16px] font-medium text-white">
                  {caption}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
