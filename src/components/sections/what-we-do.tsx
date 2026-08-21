import Link from "next/link";
import { shell } from "@/lib/content";
import { offerings } from "@/lib/sections";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ChevronRightIcon } from "@/components/ui/icons";

export function WhatWeDo() {
  return (
    <section
      id="what-we-offer"
      aria-labelledby="offerings-heading"
      className="py-16 lg:py-20 defer-paint lg:[--defer-h:559px]"
    >
      <div className={shell}>
        <div className="text-center">
          <Eyebrow>What we do</Eyebrow>
        </div>

        {/* Headline left, supporting note right behind a rule — as drawn. */}
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-start lg:gap-14">
          <h2
            id="offerings-heading"
            className="text-[28px] leading-[1.22] font-bold tracking-[-0.01em] text-black-2 sm:text-[36px] lg:text-[44px]"
          >
            <span className="inline-block rounded-lg bg-surface-muted px-3 leading-[1.25] text-brand-green lg:px-4">
              Products, Services
            </span>
            <span className="mt-2 block">and Intelligent Technology</span>
          </h2>
          <p className="max-w-[500px] text-[17px] leading-[1.45] text-grey-2 lg:border-l lg:border-grey-5 lg:pl-8">
            Micro Clean NexGen combines intelligent cleaning products,
            professional steam-cleaning services and connected technology to
            support different operational needs.
          </p>
        </div>

        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          {offerings.map(({ title, body, cta, banner }) => (
            <li
              key={title}
              className="flex flex-col rounded-panel border border-[#dbdade] bg-white p-6"
            >
              <h3
                className={`flex min-h-[92px] items-center justify-center rounded-card px-4 text-center text-xl font-bold sm:text-[22px] ${banner}`}
              >
                {title}
              </h3>

              <p className="mt-6 flex-1 text-[15px] leading-[24px] text-grey-3">
                {body}
              </p>

              <Link
                href="#contact"
                className="group mt-6 flex items-center justify-center gap-2 rounded-card bg-grey-5/70 py-3.5 text-[15px] font-semibold text-grey-1 transition-colors hover:bg-grey-5"
              >
                {cta}
                <ChevronRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
