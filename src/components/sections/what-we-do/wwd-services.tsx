import Image from "next/image";
import { serviceAreas } from "@/lib/what-we-do";
import { shell } from "@/lib/content";
import { SectionHeading } from "@/components/ui/section-heading";

export function WwdServices() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative isolate overflow-hidden bg-black-1 py-16 lg:py-20"
    >
      <div className="grid-lines absolute inset-0 -z-10" aria-hidden />

      <div className={shell}>
        {/* The one section whose headline is set in brand green rather than
            white, as drawn. */}
        <SectionHeading
          eyebrow="Our services"
          lead="Professional Steam Cleaning Services"
          tone="dark"
          headingClassName="text-brand-green"
          headingId="services-heading"
        >
          <div className="mt-8 space-y-4 rounded-panel bg-[#181818] px-6 py-7 text-center sm:px-10">
            <p className="text-[15px] leading-[26px] text-white/90">
              Alongside our product range, Micro Clean NexGen provides
              professional steam-cleaning services for organisations that need
              effective, technology-led cleaning without operating their own
              equipment.
            </p>
            <p className="text-[15px] leading-[26px] text-white/90">
              Our services can be adapted to different surfaces, facilities and
              operating environments using appropriate steam-cleaning methods
              and equipment.
            </p>
          </div>
        </SectionHeading>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {serviceAreas.map(({ title, body, image, alt }) => (
            <li
              key={title}
              className="overflow-hidden rounded-panel bg-white"
            >
              <div className="relative">
                <Image
                  src={image}
                  alt={alt}
                  placeholder="blur"
                  sizes="(max-width: 639px) 88vw, (max-width: 1023px) 44vw, 392px"
                  className="aspect-[392/230] w-full object-cover"
                />
                {/* White scrim so the title reads straight out of the photo. */}
                <div
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-white to-white/0"
                />
              </div>
              <div className="-mt-6 px-7 pb-8">
                <h3 className="relative text-xl font-bold text-grey-1">
                  {title}
                </h3>
                <div className="mt-4 space-y-4">
                  {body.map((text) => (
                    <p key={text} className="text-[15px] leading-[24px] text-grey-3">
                      {text}
                    </p>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
