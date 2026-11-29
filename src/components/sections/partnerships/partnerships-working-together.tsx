import Image from "next/image";
import { shell } from "@/lib/content";
import { workingTogether } from "@/lib/images/partnerships";
import {
  ecosystemRows,
  progressMarkers,
  workingTogetherParagraphs,
} from "@/lib/partnerships";
import { CheckIcon } from "@/components/ui/check-item";
import { Eyebrow } from "@/components/ui/eyebrow";

export function PartnershipsWorkingTogether() {
  return (
    <section
      id="working-together"
      aria-labelledby="working-together-heading"
      className="py-16 defer-paint sm:py-20 lg:pt-[120px] lg:[--defer-h:880px]"
    >
      <div className={shell}>
        <div className="reveal text-center">
          <Eyebrow>Working together</Eyebrow>
          <h2
            id="working-together-heading"
            className="mt-6 text-[28px] leading-[1.18] font-bold tracking-[-0.01em] text-grey-2 sm:text-[36px] lg:text-[46px]"
          >
            From Government Pilots to Commercial Scale
          </h2>
        </div>

        {/* Photo left, fading into the copy on the right. */}
        <div className="reveal mt-10 grid overflow-hidden rounded-panel bg-white shadow-[0_2px_18px_-4px_rgb(19_57_48/0.14)] ring-1 ring-grey-5 lg:mt-12 lg:grid-cols-[minmax(0,575px)_minmax(0,1fr)]">
          <div className="relative aspect-[575/300] lg:aspect-auto lg:min-h-[258px]">
            <Image
              src={workingTogether}
              alt="A business, design and engineering team reviewing a holographic model of a connected smart city"
              fill
              placeholder="blur"
              sizes="(max-width: 1023px) 96vw, 575px"
              className="object-cover object-[30%_50%]"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-white to-white/0 lg:inset-y-0 lg:right-0 lg:left-auto lg:h-auto lg:w-1/3 lg:bg-linear-to-l" />
          </div>

          <div className="px-6 pt-4 pb-8 sm:px-8 lg:py-10 lg:pr-10 lg:pl-4">
            <div className="space-y-4 text-[16px] leading-[1.55] text-grey-2">
              {workingTogetherParagraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-3">
              {progressMarkers.map((label) => (
                <li
                  key={label}
                  className="flex items-center gap-2.5 font-mono text-[14px] tracking-[0.01em] text-grey-1"
                >
                  <CheckIcon className="size-[18px]" />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Ecosystem wall: three centred rows of chips, each sized to its
            mark. Chips lift on hover; rows rise in one after another. */}
        <div className="mt-10 space-y-4 lg:mt-12">
          {ecosystemRows.map((row, r) => (
            <ul
              key={r}
              aria-label={r === 0 ? "Our ecosystem" : undefined}
              className="reveal flex flex-wrap justify-center gap-3 sm:gap-4"
            >
              {row.map(({ src, alt, h }) => (
                <li
                  key={alt}
                  className="grid h-[64px] place-items-center rounded-card bg-white px-4 shadow-[0_2px_10px_-2px_rgb(19_57_48/0.12)] ring-1 ring-grey-5 transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_14px_28px_-14px_rgb(19_57_48/0.35)] sm:h-[80px] sm:px-5"
                >
                  <Image
                    src={src}
                    alt={alt}
                    sizes="320px"
                    style={{ height: h }}
                    className="max-h-[40px] w-auto max-w-[240px] object-contain sm:max-h-none sm:max-w-[360px]"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
