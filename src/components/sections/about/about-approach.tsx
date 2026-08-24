import Image from "next/image";
import { approach } from "@/lib/about";
import { shell } from "@/lib/content";
import { Eyebrow } from "@/components/ui/eyebrow";

export function AboutApproach() {
  return (
    <section
      id="our-approach"
      aria-labelledby="approach-heading"
      className="py-16 lg:py-20"
    >
      <div className={shell}>
        <div className="text-center">
          <Eyebrow>Our approach</Eyebrow>
          <h2
            id="approach-heading"
            className="mx-auto mt-6 max-w-[820px] text-[28px] leading-[1.18] font-bold tracking-[-0.01em] text-grey-1 sm:text-[36px] lg:text-[44px]"
          >
            Technology, Intelligence and Service Working Together
          </h2>
          <p className="mx-auto mt-5 max-w-[860px] text-[15px] leading-[26px] text-grey-3">
            Micro Clean NexGen is built around an integrated approach that
            connects advanced cleaning equipment, intelligent technology and
            practical real-world application.
          </p>
        </div>

        <ul className="mt-12 grid gap-8 lg:grid-cols-2">
          {approach.map(({ title, body, image, alt }) => (
            <li
              key={title}
              className="rounded-panel border border-hairline bg-white p-6 shadow-[0_1px_2px_rgb(0_0_0/0.03)]"
            >
              <Image
                src={image}
                alt={alt}
                placeholder="blur"
                sizes="(max-width: 1023px) 90vw, 552px"
                className="aspect-[552/334] w-full rounded-card object-cover"
              />
              <h3 className="mt-6 text-xl font-medium text-grey-1 sm:text-[22px]">
                {title}
              </h3>
              <p className="mt-3 text-[15px] leading-[24px] text-grey-3">
                {body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
