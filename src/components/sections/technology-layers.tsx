import Image from "next/image";
import { shell } from "@/lib/content";
import { layers } from "@/lib/sections";
import { CheckIcon } from "@/components/ui/check-item";
import { Eyebrow } from "@/components/ui/eyebrow";

export function TechnologyLayers() {
  return (
    <section
      id="technology"
      aria-labelledby="layers-heading"
      className="bg-surface-alt py-16 lg:py-20 defer-paint lg:[--defer-h:727px]"
    >
      <div className={shell}>
        <div className="text-center">
          <Eyebrow>Our technology</Eyebrow>
          <h2
            id="layers-heading"
            className="mt-6 text-[28px] leading-[1.18] font-bold tracking-[-0.01em] text-black-2 sm:text-[36px] lg:text-[44px]"
          >
            One Connected Technology Platform
          </h2>
        </div>

        <ul className="mt-12 grid gap-6 lg:grid-cols-3">
          {layers.map(({ badge, title, body, image, alt }) => (
            <li
              key={badge}
              className="flex flex-col rounded-panel bg-white p-6 shadow-[0_1px_2px_rgb(0_0_0/0.03)]"
            >
              <div className="relative">
                <Image
                  src={image}
                  alt={alt}
                  placeholder="blur"
                  sizes="(max-width: 1023px) 90vw, 356px"
                  className="aspect-[356/320] w-full rounded-card object-cover"
                />
                <span className="absolute top-3 left-3 rounded-md bg-brand-lime px-3 py-1.5 text-[15px] font-semibold text-grey-1">
                  {badge}
                </span>
              </div>

              <div className="mt-6 flex-1 rounded-card bg-surface-leaf p-5">
                <h3 className="text-xl font-medium text-grey-1">{title}</h3>
                <p className="mt-3 flex items-start gap-2.5">
                  <CheckIcon className="mt-0.5 size-[17px]" />
                  <span className="text-[15px] leading-[24px] text-grey-2">
                    {body}
                  </span>
                </p>
              </div>
            </li>
          ))}
        </ul>

      </div>
    </section>
  );
}
