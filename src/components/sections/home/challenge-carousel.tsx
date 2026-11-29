"use client";

import Image from "next/image";
import {
  type CSSProperties,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import type { ChallengeSlide } from "@/lib/home";

/**
 * Scroll-pinned vertical carousel (desktop) / tabbed slides (below lg).
 *
 * From lg up the section pins under the header and the page scroll steps
 * through the slides: the active one sits full size in the middle, its
 * neighbours shrink towards the right edge above and below it. The runway
 * (the outer element's extra height) is the scroll budget spent per slide.
 *
 * Below lg — or when the visitor prefers reduced motion — nothing pins: the
 * labels become tap targets and the active slide fades in on its own.
 *
 * The scroll handler is passive, rAF-throttled and only sets state when the
 * active index actually changes, so it costs nothing between steps.
 */

/** Scroll budget of the runway and the pin's sticky offset, in px. */
function geometry(runway: HTMLElement, pin: HTMLElement) {
  return {
    travel: runway.offsetHeight - pin.offsetHeight,
    stickTop: parseFloat(getComputedStyle(pin).top) || 0,
  };
}

const DESKTOP = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

export function ChallengeCarousel({ slides }: { slides: ChallengeSlide[] }) {
  const [active, setActive] = useState(0);
  const runwayRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const pinnedRef = useRef(false);
  const baseId = useId();

  useEffect(() => {
    const runway = runwayRef.current;
    const pin = pinRef.current;
    if (!runway || !pin) return;
    const mq = window.matchMedia(DESKTOP);
    let frame = 0;

    const measure = () => {
      frame = 0;
      const rect = runway.getBoundingClientRect();
      const { travel, stickTop } = geometry(runway, pin);
      if (travel <= 0) return;
      const progress = Math.min(
        Math.max((stickTop - rect.top) / travel, 0),
        0.9999,
      );
      const next = Math.floor(progress * slides.length);
      setActive((prev) => (prev === next ? prev : next));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    const sync = () => {
      pinnedRef.current = mq.matches;
      window.removeEventListener("scroll", onScroll);
      if (mq.matches) {
        window.addEventListener("scroll", onScroll, { passive: true });
        measure();
      }
    };

    sync();
    mq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [slides.length]);

  /* On desktop a label scrolls the page to that slide's stretch of the
     runway, so the scroll position and the carousel never disagree. */
  const select = useCallback(
    (i: number) => {
      const runway = runwayRef.current;
      const pin = pinRef.current;
      if (!pinnedRef.current || !runway || !pin) {
        setActive(i);
        return;
      }
      const top = runway.getBoundingClientRect().top + window.scrollY;
      const { travel, stickTop } = geometry(runway, pin);
      window.scrollTo({
        top: top - stickTop + ((i + 0.5) / slides.length) * travel,
        behavior: "smooth",
      });
    },
    [slides.length],
  );

  return (
    <div
      ref={runwayRef}
      className="[--gap:36px] [--h:min(310px,22vw,calc((100svh-240px)/1.85))] [--s:0.387] [--stage:var(--h)] [--step:calc(var(--h)*(1+var(--s))/2+var(--gap))] lg:h-[calc(var(--stage)+var(--steps)*48svh)] motion-reduce:lg:h-auto"
      style={{ "--steps": slides.length - 1 } as CSSProperties}
    >
      {/* The pin is exactly as tall as the active card and is centred under
          the header by its sticky offset. The smaller neighbour cards hang
          above and below it as overflow, so no empty slot is reserved for
          the "previous" card on the first slide or the "next" card on the
          last — the section ends right under the cards. */}
      <div
        ref={pinRef}
        className="lg:sticky lg:top-[max(88px,calc((100svh+88px-var(--stage))/2))] lg:flex lg:h-(--stage) lg:items-center motion-reduce:lg:static motion-reduce:lg:h-auto"
      >
        <div className="w-full lg:grid lg:grid-cols-[230px_minmax(0,1fr)] lg:items-center lg:gap-8 xl:grid-cols-[340px_minmax(0,1fr)] xl:gap-0">
          {/* Labels: a wrapping row of chips below lg, a list from lg up. */}
          <div
            role="tablist"
            aria-label="Building challenges"
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 lg:flex-col lg:gap-[18px]"
          >
            {slides.map(({ label }, i) => {
              const on = i === active;
              return (
                <button
                  key={label}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${i}`}
                  aria-selected={on}
                  aria-controls={`${baseId}-panel-${i}`}
                  onClick={() => select(i)}
                  className={`group flex shrink-0 items-center gap-3 rounded-full border px-4 py-2 text-left text-[14px] whitespace-nowrap transition-[color,background-color,border-color,font-size] duration-300 ease-out lg:rounded-none lg:border-0 lg:p-0 lg:whitespace-normal ${
                    on
                      ? "border-brand-green bg-brand-green/10 font-medium text-accent-green lg:bg-transparent lg:text-[20px] lg:text-brand-green"
                      : "border-grey-5 bg-white text-black-2 hover:border-brand-green/50 hover:text-accent-green lg:bg-transparent lg:text-[16px]"
                  }`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                    className={`hidden size-6 shrink-0 transition-[opacity,transform,margin] duration-300 lg:block ${
                      on
                        ? "translate-x-0 opacity-100"
                        : "-mr-9 -translate-x-3 opacity-0"
                    }`}
                  >
                    <path d="M4 12h15m-6-6 6 6-6 6" />
                  </svg>
                  {label}
                </button>
              );
            })}
          </div>

          {/* Stage. From lg up every slide is stacked in the same spot and
              offset by its distance from the active one. */}
          <ul
            className="mt-8 lg:relative lg:mt-0 lg:h-(--stage)"
          >
            {slides.map(({ label, body, image, alt }, i) => {
              const pos = Math.max(-2, Math.min(2, i - active));
              const near = Math.abs(pos) === 1;
              return (
                <li
                  key={label}
                  id={`${baseId}-panel-${i}`}
                  role="tabpanel"
                  aria-labelledby={`${baseId}-tab-${i}`}
                  aria-hidden={pos !== 0}
                  onClick={near ? () => select(i) : undefined}
                  style={
                    {
                      "--y": `calc(-50% + ${pos} * var(--step))`,
                      "--k": pos === 0 ? 1 : "var(--s)",
                    } as CSSProperties
                  }
                  className={`lg:absolute lg:inset-x-0 lg:top-1/2 lg:flex lg:h-(--h) lg:flex-row lg:origin-right lg:translate-y-(--y) lg:scale-(--k) lg:items-center lg:gap-8 lg:transition-[translate,scale,opacity] lg:duration-[650ms] lg:ease-[cubic-bezier(0.22,0.61,0.36,1)] ${
                    pos === 0
                      ? "flex animate-[reveal-up_0.45s_ease-out_both] flex-col lg:z-10 lg:animate-none lg:opacity-100"
                      : near
                        ? "hidden lg:z-0 lg:cursor-pointer lg:opacity-55 lg:hover:opacity-80"
                        : "hidden lg:pointer-events-none lg:opacity-0"
                  }`}
                >
                  <p className="order-2 mt-5 text-[16px] leading-[1.5] text-grey-3 lg:order-1 lg:mt-0 lg:max-w-[300px] lg:flex-1 lg:text-[16px]">
                    {body}
                  </p>
                  <div className="relative order-1 aspect-[548/310] w-full overflow-hidden rounded-[22px] bg-surface-muted shadow-[0_12px_32px_-18px_rgb(19_57_48/0.35)] lg:order-2 lg:h-full lg:w-auto lg:shrink-0">
                    <Image
                      src={image}
                      alt={alt}
                      fill
                      sizes="(max-width: 1023px) 92vw, 548px"
                      className="object-cover"
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
