import Image from "next/image";
import { shell } from "@/lib/content";
import { robots } from "@/lib/home";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { ChevronRightIcon } from "@/components/ui/icons";

export function HomeProducts() {
  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="relative isolate overflow-hidden bg-brand-deep py-14 defer-paint sm:py-20 lg:[--defer-h:1000px]"
    >
      <div className="absolute inset-0 -z-10 grid-lines" aria-hidden />

      <div className={shell}>
        <div className="reveal">
          <SectionHeading
            eyebrow="Our products"
            lead="Three Robots."
            highlight="One Hygiene Platform."
            highlightTone="lime"
            tone="dark"
            headingId="products-heading"
          >
            <p className="mx-auto mt-6 max-w-[780px] text-[16px] leading-[1.7] text-white/90 sm:text-[18px]">
              Each SteamBot is designed for a specific building environment
              while sharing the same NexGen intelligence platform.
            </p>
          </SectionHeading>
        </div>

        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {robots.map(({ title, badge, use, body, image, alt }, i) => (
            <li
              key={title}
              className={`reveal group rounded-panel bg-brand-deep-sunken p-5 ring-1 ring-white/5 transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgb(154_241_81/0.35)] hover:ring-brand-lime/20 sm:p-6 ${
                i === 2
                  ? "md:col-span-2 md:mx-auto md:w-[calc(50%-0.75rem)] lg:col-span-1 lg:mx-0 lg:w-auto"
                  : ""
              }`}
            >
              <div className="overflow-hidden rounded-card">
                <Image
                  src={image}
                  alt={alt}
                  placeholder="blur"
                  sizes="(max-width: 767px) 90vw, (max-width: 1023px) 45vw, 346px"
                  className="aspect-[345/233] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
              </div>
              <h3 className="mt-6 text-[20px] font-medium text-white">
                {title}
              </h3>
              <p className="mt-3 inline-block rounded-md border border-brand-lime/25 px-3 py-1.5 text-[13px] font-medium text-brand-lime">
                {badge}
              </p>
              <hr className="mt-4 border-white/15" />
              <p className="mt-4 text-[16px] leading-[1.55] text-white">
                {use}
              </p>
              <p className="mt-3 text-[16px] leading-[1.55] text-white/80">
                {body}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex justify-center">
          <ButtonLink href="/what-we-do" variant="lime">
            Explore NexGen Robots
            <ChevronRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
