import Image from "next/image";
import Link from "next/link";
import { wwdImages } from "@/lib/assets";
import { provisionCards } from "@/lib/what-we-do";
import { shell } from "@/lib/content";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ChevronRightIcon } from "@/components/ui/icons";

const badge =
  "grid size-11 place-items-center rounded-lg bg-brand-lime text-lg font-semibold text-white";
const ghostButton =
  "group mt-6 flex items-center justify-center gap-2 rounded-card bg-grey-5/70 py-3.5 text-[15px] font-semibold text-grey-1 transition-colors hover:bg-grey-5";
/* The design washes these cards from a light grey at the top-left to white at
   the bottom-right rather than filling them flat. */
const cardClass =
  "rounded-panel border border-[#f2f2f2] bg-linear-to-br from-[#f6f6f6] via-white to-white shadow-[0_1px_2px_rgb(0_0_0/0.03)]";

export function WwdProvide() {
  const [first, ...rest] = provisionCards;

  return (
    <section
      id="what-we-provide"
      aria-labelledby="provide-heading"
      className="py-16 lg:py-20"
    >
      <div className={shell}>
        <div className="text-center">
          <Eyebrow>What we provide</Eyebrow>
          <h2
            id="provide-heading"
            className="mt-6 text-[28px] leading-[1.18] font-bold tracking-[-0.01em] text-grey-1 sm:text-[36px] lg:text-[44px]"
          >
            Products, Services and Intelligent Technology
          </h2>
          <p className="mx-auto mt-5 max-w-[900px] text-[15px] leading-[26px] text-grey-3">
            Micro Clean NexGen brings together specialised cleaning equipment,
            professional steam-cleaning services and connected technology to
            support different operational requirements.
          </p>
        </div>

        {/* Tall image card beside two stacked cards, as drawn. Both columns
            stretch so card 01 and card 03 finish on the same line, as they do
            in the design. */}
        <div className="mt-11 grid gap-8 lg:grid-cols-[480px_minmax(0,1fr)]">
          <div className={`flex flex-col overflow-hidden ${cardClass}`}>
            {/* The design crops in hard on the machine. Recovered by
                correlation as a 2x zoom centred on 35%/82%; sizes asks for the
                larger variant so the enlarged crop stays sharp. */}
            <div className="relative aspect-[483/397] w-full overflow-hidden">
              <Image
                src={wwdImages.provide}
                alt="An operator beside an MCN Ultra steam cleaner in a transport terminal"
                placeholder="blur"
                sizes="(max-width: 1023px) 190vw, 960px"
                className="h-full w-full origin-[35%_82%] scale-200 object-cover"
              />
              {/* The photo dissolves into the card over its last ~80px, with
                  the step badge sitting across that edge. */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-white via-white/85 to-white/0"
              />
              <span className={`${badge} absolute bottom-0 left-7`}>
                {first.step}
              </span>
            </div>
            <div className="flex flex-1 flex-col px-7 pt-5 pb-7">
              <h3 className="text-[22px] font-medium text-grey-1">
                {first.title}
              </h3>
              <div className="mt-3 flex-1 space-y-4">
                {first.body.map((text) => (
                  <p key={text} className="text-[15px] leading-[24px] text-grey-3">
                    {text}
                  </p>
                ))}
              </div>
              <Link href={first.href} className={ghostButton}>
                {first.cta}
                <ChevronRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* flex, not grid: the two cards keep their own heights rather than
              splitting the column evenly, and the last one takes up the slack
              so its base meets card 01's. */}
          <div className="flex flex-col gap-8">
            {rest.map((card, i) => (
              <div
                key={card.step}
                className={`${cardClass} p-6 sm:p-8 ${i === rest.length - 1 ? "lg:flex-1" : ""}`}
              >
                <span className={badge}>{card.step}</span>
                <h3 className="mt-4 text-[22px] font-medium text-grey-1">
                  {card.title}
                </h3>
                <div className="mt-3 space-y-4">
                  {card.body.map((text) => (
                    <p key={text} className="text-[15px] leading-[24px] text-grey-3">
                      {text}
                    </p>
                  ))}
                </div>
                <Link
                  href={card.href}
                  className={`${ghostButton} sm:w-[348px]`}
                >
                  {card.cta}
                  <ChevronRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
