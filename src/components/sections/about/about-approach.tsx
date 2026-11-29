import Image from "next/image";
import { approach } from "@/lib/about";
import { shell } from "@/lib/content";
import { Eyebrow } from "@/components/ui/eyebrow";

export function AboutApproach() {
  return (
    <section
      id="our-approach"
      aria-labelledby="approach-heading"
      className="defer-paint py-14 sm:py-20 lg:[--defer-h:1260px]"
    >
      <div className={shell}>
        <div className="reveal text-center">
          <Eyebrow>Our approach</Eyebrow>
          <h2
            id="approach-heading"
            className="mx-auto mt-6 max-w-[820px] text-[28px] leading-[1.25] font-bold tracking-[-0.01em] text-grey-1 sm:text-[38px] lg:text-[46px]"
          >
            Technology, Intelligence and Hygiene Working Together
          </h2>
          <p className="mx-auto mt-6 max-w-[880px] text-[16px] leading-[1.6] text-grey-2 sm:text-[18px]">
            NexGen integrates autonomous robotics, steam hygiene, air
            purification and AI-powered intelligence into one connected
            platform for healthier building operations.
          </p>
        </div>

        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-12 lg:gap-7">
          {approach.map(({ title, body, image, alt }) => (
            <li
              key={title}
              className="reveal group rounded-panel border border-grey-5 bg-white p-5 transition-[translate,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-brand-lime/60 hover:shadow-[0_22px_48px_-28px_rgb(88_194_0/0.5)] sm:p-6"
            >
              <div className="overflow-hidden rounded-card bg-surface-muted">
                <Image
                  src={image}
                  alt={alt}
                  sizes="(max-width: 767px) 90vw, 556px"
                  className="aspect-[556/286] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
              </div>
              <h3 className="mt-6 text-[22px] font-medium text-grey-1 sm:text-[24px]">
                {title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-grey-2 sm:text-[16px]">
                {body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
