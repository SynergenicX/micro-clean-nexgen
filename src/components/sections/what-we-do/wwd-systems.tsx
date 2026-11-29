import Image from "next/image";
import type { ReactNode } from "react";
import { shell } from "@/lib/content";
import { steamIntelligence } from "@/lib/images/what-we-do";
import { systems, type IntelligenceSystem } from "@/lib/what-we-do";
import { CheckIcon } from "@/components/ui/check-item";
import { Eyebrow } from "@/components/ui/eyebrow";

function SystemCard({
  system: { step, title, body, features },
  className = "",
  media,
  twoCol = true,
}: {
  system: IntelligenceSystem;
  className?: string;
  media?: ReactNode;
  twoCol?: boolean;
}) {
  return (
    <li
      className={`reveal group flex flex-col rounded-panel border border-hairline bg-white p-5 shadow-[0_1px_2px_rgb(0_0_0/0.03)] transition-shadow duration-300 hover:shadow-[0_20px_44px_-28px_rgb(19_57_48/0.35)] sm:p-6 ${className}`}
    >
      {media}
      <h3 className="flex items-baseline gap-3 text-[22px] font-medium text-grey-1 sm:text-[24px]">
        <span className="font-mono text-[16px] text-grey-2 sm:text-[17px]">
          {step}
        </span>
        {title}
      </h3>
      <p className="mt-4 text-[15px] leading-[1.45] text-grey-2 sm:text-[16px]">
        {body}
      </p>
      <ul
        className={`mt-6 grid gap-x-6 gap-y-3.5 rounded-card bg-surface-leaf p-5 ${
          twoCol ? "sm:grid-cols-2" : ""
        }`}
      >
        {features.map((f) => (
          <li
            key={f}
            className="flex items-start gap-3 text-[15px] text-grey-1 sm:text-[16px]"
          >
            <CheckIcon className="mt-0.5 size-[18px]" />
            {f}
          </li>
        ))}
      </ul>
    </li>
  );
}

export function WwdSystems() {
  const [robotics, cleanAir, steam, ...rest] = systems;

  return (
    <section
      id="technology"
      aria-labelledby="systems-heading"
      className="defer-paint bg-surface-alt py-14 sm:py-20 lg:[--defer-h:1320px]"
    >
      <div className={shell}>
        <div className="reveal text-center">
          <Eyebrow>Our technology</Eyebrow>
          <h2
            id="systems-heading"
            className="mt-6 text-[28px] leading-[1.18] font-bold tracking-[-0.01em] text-grey-1 sm:text-[38px] lg:text-[46px]"
          >
            Six Intelligent Systems. One Platform.
          </h2>
          <p className="mx-auto mt-5 max-w-[880px] text-[16px] leading-[1.6] text-grey-2 sm:text-[18px]">
            NexGen combines robotics, steam, clean air, hygiene and Edge AI
            technologies into an integrated system for intelligent building
            operations.
          </p>
        </div>

        {/* Bento: 01 and 02 stacked on the left, the steam card (with its
            photo) spanning both rows on the right, then 04–06 across. */}
        <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-12 lg:grid-cols-6 lg:gap-[18px]">
          <SystemCard system={robotics} className="lg:col-span-3" />
          <SystemCard
            system={steam}
            className="md:row-span-2 lg:col-span-3"
            media={
              <div className="mb-6 overflow-hidden rounded-card">
                <Image
                  src={steamIntelligence}
                  alt="A steam cleaning head releasing a fine, even sheet of steam across a floor"
                  sizes="(max-width: 767px) 90vw, (max-width: 1023px) 45vw, 564px"
                  className="aspect-[564/265] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
            }
          />
          <SystemCard system={cleanAir} className="lg:col-span-3" />
          {rest.map((s, i) => (
            <SystemCard
              key={s.step}
              system={s}
              twoCol={false}
              className={`lg:col-span-2 ${
                i === 2
                  ? "md:col-span-2 md:mx-auto md:w-[calc(50%-0.5rem)] lg:mx-0 lg:w-auto"
                  : ""
              }`}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
