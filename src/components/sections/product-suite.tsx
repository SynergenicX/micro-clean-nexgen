import Image from "next/image";
import { shell } from "@/lib/content";
import { products } from "@/lib/sections";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { ChevronRightIcon } from "@/components/ui/icons";

export function ProductSuite() {
  return (
    <section
      id="product-suite"
      aria-labelledby="suite-heading"
      className="relative isolate overflow-hidden bg-brand-deep py-16 lg:py-20 defer-paint lg:[--defer-h:1219px]"
    >
      <div className="grid-lines absolute inset-0 -z-10" aria-hidden />

      <div className={shell}>
        <SectionHeading
          eyebrow="Our products"
          lead="MCN Ultra"
          highlight="Product Range"
          highlightTone="lime"
          tone="dark"
          headingId="suite-heading"
        />

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map(({ title, badge, body, image, alt }) => (
            <li
              key={title}
              className="rounded-panel bg-brand-deep-sunken p-6 ring-1 ring-white/5"
            >
              <Image
                src={image}
                alt={alt}
                placeholder="blur"
                sizes="(max-width: 639px) 88vw, (max-width: 1023px) 44vw, 346px"
                className="aspect-[346/240] w-full rounded-card object-cover"
              />
              <h3 className="mt-5 text-[19px] font-semibold text-white">
                {title}
              </h3>
              <p className="mt-3 inline-block rounded-md border border-white/15 px-2.5 py-1 text-[13px] font-medium text-brand-lime">
                {badge}
              </p>
              <hr className="mt-4 border-white/12" />
              <p className="mt-4 text-[15px] leading-[26px] text-white/75">
                {body}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex justify-center">
          {/* The one lime-filled button in the design. */}
          <ButtonLink
            href="#contact"
            variant="outline"
            className="border-transparent bg-brand-lime text-black-3 hover:bg-[#8ae63f]"
          >
            Explore the Product Range
            <ChevronRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
