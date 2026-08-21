import Image from "next/image";
import { shell } from "@/lib/content";
import { services } from "@/lib/sections";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { ChevronRightIcon } from "@/components/ui/icons";

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative isolate overflow-hidden bg-black-1 py-16 lg:py-20 defer-paint lg:[--defer-h:1150px]"
    >
      <div className="grid-lines absolute inset-0 -z-10" aria-hidden />
      {/* Soft green bloom behind the headline, as in the design. */}
      <div
        aria-hidden
        className="absolute -top-20 left-1/2 -z-10 size-[560px] -translate-x-1/2 rounded-full bg-brand-primary/45 blur-[120px]"
      />

      <div className={shell}>
        <SectionHeading
          eyebrow="Our services"
          lead="Professional Steam"
          highlight="Cleaning Services"
          highlightTone="lime"
          tone="dark"
          headingId="services-heading"
        >
          <p className="mx-auto mt-6 max-w-[720px] text-[15px] leading-[27px] text-white/85">
            Alongside our product range, Micro Clean NexGen provides
            professional steam-cleaning services for organisations that need
            effective cleaning without purchasing or operating their own
            equipment. Our services can be adapted to different surfaces,
            facilities and operating environments using appropriate
            steam-cleaning methods and equipment.
          </p>
        </SectionHeading>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ title, image, alt }) => (
            <li
              key={title}
              className="group relative overflow-hidden rounded-panel bg-white"
            >
              <Image
                src={image}
                alt={alt}
                placeholder="blur"
                sizes="(max-width: 639px) 88vw, (max-width: 1023px) 44vw, 392px"
                className="aspect-[392/360] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              {/* Caption on a white scrim rising out of the photo. */}
              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-white via-white/95 to-transparent px-7 pt-20 pb-6">
                <h3 className="text-xl font-bold text-grey-1">{title}</h3>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex justify-center">
          <ButtonLink
            href="#contact"
            variant="outline"
            className="border-transparent bg-brand-lime text-black-3 hover:bg-[#8ae63f]"
          >
            Explore Our Services
            <ChevronRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
