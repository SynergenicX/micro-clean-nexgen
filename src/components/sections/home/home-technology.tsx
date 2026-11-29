import Image from "next/image";
import { shell } from "@/lib/content";
import { platformLayers } from "@/lib/home";
import { ButtonLink } from "@/components/ui/button";
import { CheckIcon } from "@/components/ui/check-item";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ChevronRightIcon } from "@/components/ui/icons";

export function HomeTechnology() {
  return (
    <section
      id="technology"
      aria-labelledby="technology-heading"
      className="bg-surface-alt py-14 defer-paint sm:py-20 lg:[--defer-h:690px]"
    >
      <div className={shell}>
        <div className="reveal text-center">
          <Eyebrow>Our technology</Eyebrow>
          <h2
            id="technology-heading"
            className="mt-6 text-[28px] leading-[1.18] font-bold tracking-[-0.01em] text-black-2 sm:text-[36px] lg:text-[44px]"
          >
            One Connected Robotics Platform
          </h2>
        </div>

        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-4 xl:gap-4">
          {platformLayers.map(
            ({ badge, badgeTone, title, body, image, alt }, i) => (
              <li
                key={badge}
                className={`reveal group rounded-panel bg-white p-5 shadow-[0_1px_2px_rgb(0_0_0/0.03)] transition-shadow duration-300 hover:shadow-[0_20px_44px_-26px_rgb(19_57_48/0.35)] sm:p-6 ${
                  i === 2
                    ? "md:col-span-2 md:mx-auto md:w-1/2 lg:col-span-1 lg:mx-0 lg:w-auto"
                    : ""
                }`}
              >
                <div className="relative">
                  <div className="overflow-hidden rounded-card bg-surface-muted">
                    <Image
                      src={image}
                      alt={alt}
                      sizes="(max-width: 767px) 90vw, (max-width: 1023px) 45vw, 354px"
                      className="aspect-[354/252] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>

                  {/* The tab that rises out of the text panel, as drawn. */}
                  <div className="absolute bottom-0 left-0 h-[34px] w-[64%] translate-y-px rounded-tl-[14px] bg-white [clip-path:polygon(0_0,82%_0,100%_100%,0_100%)]" />
                  <span
                    className={`absolute bottom-1.5 left-3 rounded-full px-2.5 py-1 text-[13px] font-semibold tracking-[0.02em] uppercase ${badgeTone}`}
                  >
                    {badge}
                  </span>
                </div>

                <div className="rounded-b-card border border-t-0 border-hairline px-3 pt-3 pb-5">
                  <h3 className="text-[19px] font-medium text-grey-1 sm:text-[20px]">
                    {title}
                  </h3>
                  <hr className="mt-3 border-grey-5" />
                  <p className="mt-4 flex items-start gap-3">
                    <CheckIcon className="mt-0.5 size-[19px]" />
                    <span className="text-[15px] leading-[1.5] text-grey-2">
                      {body}
                    </span>
                  </p>
                </div>
              </li>
            ),
          )}
        </ul>

        <div className="mt-12 flex justify-center">
          <ButtonLink href="/what-we-do" variant="lime">
            Explore Our Technology
            <ChevronRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
