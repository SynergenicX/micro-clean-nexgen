import type { CSSProperties } from "react";
import Image from "next/image";
import { shell } from "@/lib/content";
import { environments } from "@/lib/home";
import { SectionHeading } from "@/components/ui/section-heading";
import { StackController } from "@/components/ui/stack-controller";

const STACK_ID = "where-we-work-stack";

/* Three rows of three, as drawn. */
const rows = [0, 3, 6].map((start) => environments.slice(start, start + 3));

/**
 * "Wallet" stack, after nativetoolkit.com's capabilities section.
 *
 * lg and up: each row of three is a sticky panel; the next row slides up
 *   over it while the covered one shrinks and dims (StackController feeds
 *   `--stack-p`). Each row sticks a little lower so the stacked edges show.
 * Below lg: the row wrappers drop out of layout (`display: contents`) and
 *   each card becomes its own sticky panel, so phones get a nine-card deck.
 * Reduced motion: nothing sticks; it is a plain grid.
 *
 * The section uses `overflow-clip`, not `overflow-hidden` — hidden would make
 * it a scroll container and stop the panels sticking to the viewport.
 */
export function HomeEnvironments() {
  let cardIndex = 0;

  return (
    <section
      id="where-we-work"
      aria-labelledby="environments-heading"
      className="relative isolate overflow-clip bg-black-1 py-14 sm:py-20"
    >
      <div
        className="absolute inset-0 -z-10 grid-lines opacity-80"
        aria-hidden
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(60%_60%_at_50%_0%,rgb(88_194_0/0.14),transparent_70%)]"
      />

      <div className={shell}>
        <div className="reveal">
          <SectionHeading
            eyebrow="Where we work"
            lead="Built for"
            highlight="Complex Building Environments"
            highlightTone="lime"
            tone="dark"
            headingId="environments-heading"
          >
            <p className="mx-auto mt-6 max-w-[720px] text-[16px] leading-[1.7] text-white/90 sm:text-[18px]">
              NexGen systems are designed for facilities where hygiene, air
              quality, automation and operational efficiency are increasingly
              connected.
            </p>
          </SectionHeading>
        </div>

        <div id={STACK_ID} className="mt-12 lg:mt-14">
          {rows.map((row, r) => {
            const lastRow = r === rows.length - 1;
            return (
              <div
                key={r}
                data-stack-row
                style={{ "--row": r } as CSSProperties}
                className={`contents lg:relative lg:block lg:origin-top lg:scale-[calc(1-var(--stack-p,0)*0.07)] lg:rounded-[30px] lg:bg-[#0c0f0a] lg:p-4 lg:shadow-[0_-12px_50px_-10px_rgb(154_241_81/0.18)] lg:ring-1 lg:ring-white/12 lg:will-change-transform ${
                  lastRow
                    ? ""
                    : "lg:sticky lg:top-[calc(112px+var(--row)*18px)] lg:mb-10 motion-reduce:lg:static"
                }`}
              >
                <ul className="contents lg:grid lg:grid-cols-3 lg:gap-4">
                  {row.map(({ title, body, image, alt }) => {
                    const i = cardIndex++;
                    const lastCard = i === environments.length - 1;
                    return (
                      <li
                        key={title}
                        data-stack-card
                        style={{ "--i": i } as CSSProperties}
                        className={`group relative isolate mb-5 block aspect-[390/385] max-h-[calc(100svh-120px)] w-full origin-top scale-[calc(1-var(--stack-p,0)*0.06)] overflow-hidden rounded-panel shadow-[0_-10px_36px_-12px_rgb(0_0_0/0.9)] ring-1 ring-white/15 transition-[box-shadow] duration-300 hover:ring-brand-lime/40 sm:mx-auto sm:max-w-[520px] lg:mb-0 lg:max-h-none lg:max-w-none lg:scale-100 lg:shadow-none ${
                          lastCard
                            ? ""
                            : "sticky top-[calc(80px+var(--i)*10px)] motion-reduce:static lg:static"
                        }`}
                      >
                        <Image
                          src={image}
                          alt={alt}
                          fill
                          sizes="(max-width: 639px) 92vw, (max-width: 1023px) 520px, 390px"
                          className="-z-10 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                        />
                        <div
                          aria-hidden
                          className="absolute inset-0 -z-10 bg-linear-to-t from-black from-25% via-black/70 via-45% to-black/0 to-70%"
                        />
                        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                          <h3 className="text-[21px] font-medium text-white sm:text-[23px]">
                            {title}
                          </h3>
                          <p className="mt-3 text-[15px] leading-[1.6] text-white/85 sm:text-[16px]">
                            {body}
                          </p>
                          <span
                            aria-hidden
                            className="mt-4 block h-0.5 w-10 origin-left scale-x-0 rounded-full bg-brand-lime transition-transform duration-500 group-hover:scale-x-100"
                          />
                        </div>
                        {/* Dims a card as the next one covers it (mobile). */}
                        <span
                          aria-hidden
                          className="pointer-events-none absolute inset-0 bg-black opacity-[calc(var(--stack-p,0)*0.6)] lg:hidden"
                        />
                      </li>
                    );
                  })}
                </ul>

                {/* Dims a row as the next one covers it (desktop). */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 hidden rounded-[30px] bg-black opacity-[calc(var(--stack-p,0)*0.55)] lg:block"
                />
              </div>
            );
          })}
        </div>
      </div>

      <StackController targetId={STACK_ID} />
    </section>
  );
}
