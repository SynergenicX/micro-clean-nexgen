"use client";

import { useEffect, useRef, useState } from "react";
import { journeySteps } from "@/lib/what-we-do";
import { shell } from "@/lib/content";
import { CheckIcon } from "@/components/ui/check-item";
import { Eyebrow } from "@/components/ui/eyebrow";

/**
 * Five steps shown three at a time. Built as a scroll-snap rail rather than a
 * transform slider: native swipe on touch, native keyboard scrolling, and it
 * still works if the JS never runs — the buttons only drive scrollBy.
 */
export function WwdJourney() {
  const railRef = useRef<HTMLUListElement>(null);
  const targetRef = useRef<number | null>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const update = () => {
      // A finished scroll (or a manual swipe) hands control back to the rail.
      if (targetRef.current !== null && Math.abs(rail.scrollLeft - targetRef.current) < 2) {
        targetRef.current = null;
      }
      setAtStart(rail.scrollLeft <= 2);
      setAtEnd(rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2);
    };
    update();
    rail.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      rail.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  function scrollByCard(direction: 1 | -1) {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 24 : rail.clientWidth;
    const max = rail.scrollWidth - rail.clientWidth;
    // Target a card index rather than scrollBy: a second click landing mid
    // animation would otherwise measure the in-flight position and the two
    // clicks would collapse into one card of movement.
    const from = targetRef.current ?? rail.scrollLeft;
    const next = Math.round(from / step) * step + step * direction;
    const clamped = Math.max(0, Math.min(max, next));
    targetRef.current = clamped;
    rail.scrollTo({ left: clamped, behavior: "smooth" });
  }

  return (
    <section
      id="how-we-work"
      aria-labelledby="journey-heading"
      className="bg-surface-mist py-16 lg:py-20"
    >
      <div className={shell}>
        <div className="text-center">
          <Eyebrow>How we work</Eyebrow>
          <h2
            id="journey-heading"
            className="mt-6 text-[28px] leading-[1.18] font-bold tracking-[-0.01em] text-grey-1 sm:text-[36px] lg:text-[44px]"
          >
            From Site Assessment to Live Deployment
          </h2>
          <p className="mx-auto mt-5 max-w-[940px] text-[15px] leading-[26px] text-grey-2">
            MCN products are configured around the operating environment and
            selected application before entering regular use.
          </p>
        </div>

        <ul
          ref={railRef}
          /* pt-8 leaves room for the badge that sits over each card's top edge */
          className="mt-16 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pt-8 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {journeySteps.map(({ step, title, body, listLabel, list }) => (
            <li
              key={step}
              className="relative w-[300px] shrink-0 snap-start rounded-panel border border-hairline bg-white px-6 pt-12 pb-7 sm:w-[340px] lg:w-[calc((100%-48px)/3)]"
            >
              <span className="absolute -top-8 left-1/2 grid size-16 -translate-x-1/2 place-items-center rounded-full border-[5px] border-white bg-linear-to-b from-[#6ecc12] to-[#3f9e00] text-[22px] font-semibold text-white shadow-[0_6px_16px_-6px_rgb(63_158_0/0.6)]">
                {step}
              </span>
              <h3 className="text-center text-xl font-medium text-grey-1">
                {title}
              </h3>
              <hr className="mt-3 border-hairline" />
              <p className="mt-4 text-center text-[15px] leading-[24px] text-grey-3">
                {body}
              </p>
              <div className="mt-5 rounded-card bg-surface-leaf px-5 py-5">
                <p className="text-[15px] text-grey-2">{listLabel}</p>
                <ul className="mt-3 space-y-2.5">
                  {list.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckIcon className="mt-0.5 size-[17px]" />
                      <span className="text-[15px] leading-[22px] text-grey-2">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[15px] font-medium text-grey-1">
            Once commissioning is complete, the solution can move into regular
            operation with the configured monitoring and support systems.
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={atStart}
              className="inline-flex items-center gap-2 text-[15px] font-medium text-grey-1 transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span aria-hidden>←</span> Back
              <span className="sr-only">Show previous deployment steps</span>
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              disabled={atEnd}
              className="inline-flex items-center gap-2 text-[15px] font-medium text-grey-1 transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next <span aria-hidden>→</span>
              <span className="sr-only">Show next deployment steps</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
