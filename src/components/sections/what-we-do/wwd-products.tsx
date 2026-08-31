import Image from "next/image";
import { productRange } from "@/lib/what-we-do";
import { shell } from "@/lib/content";
import { SectionHeading } from "@/components/ui/section-heading";

export function WwdProducts() {
  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="relative isolate overflow-hidden bg-brand-deep py-16 lg:py-20"
    >
      <div className="grid-lines absolute inset-0 -z-10" aria-hidden />

      <div className={shell}>
        <SectionHeading
          eyebrow="Our products"
          lead="MCN Ultra Product Range"
          tone="dark"
          headingId="products-heading"
        >
          <p className="mx-auto mt-6 max-w-[860px] text-[15px] leading-[26px] text-white/85">
            The MCN Ultra platform includes six dedicated product lines
            developed for different cleaning environments and operational
            requirements.
          </p>
        </SectionHeading>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {productRange.map(({ title, badge, lead, body, image, alt }) => (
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
              <h3 className="mt-5 text-xl font-medium text-white">{title}</h3>
              <p className="mt-3 inline-block rounded-md border border-brand-green/50 px-2.5 py-1 text-[13px] font-medium text-brand-lime">
                {badge}
              </p>
              <hr className="mt-4 border-white/12" />
              <p className="mt-4 text-[15px] leading-[24px] text-white">
                {lead}
              </p>
              <p className="mt-4 text-[15px] leading-[24px] text-white/60">
                {body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
