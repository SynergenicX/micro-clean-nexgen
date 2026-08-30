import Image from "next/image";
import { validationPilots } from "@/lib/partnerships";
import { shell } from "@/lib/content";
import { SectionHeading } from "@/components/ui/section-heading";

export function PartnershipsValidation() {
  return (
    <section
      id="validation"
      aria-labelledby="validation-heading"
      className="relative isolate overflow-hidden bg-brand-deep py-16 lg:py-20"
    >
      <div className="grid-lines absolute inset-0 -z-10" aria-hidden />

      <div className={shell}>
        <SectionHeading
          eyebrow="Public-sector validation"
          lead="Technology Tested in Real Operating Environments"
          tone="dark"
          headingId="validation-heading"
        >
          <p className="mx-auto mt-6 max-w-[880px] text-[15px] leading-[26px] text-white/85">
            Micro Clean NexGen has progressed through public-sector pilot and
            testing programmes in Hong Kong, supporting the validation of
            steam-cleaning and robotic technologies in practical environments.
          </p>
        </SectionHeading>

        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {validationPilots.map(({ badge, title, body, image, alt }) => (
            <li
              key={badge}
              className="rounded-panel bg-brand-deep-sunken p-6 ring-1 ring-white/5"
            >
              <div className="relative">
                <div className="grid aspect-[345/305] place-items-center rounded-card bg-white p-6">
                  <Image
                    src={image}
                    alt={alt}
                    sizes="(max-width: 767px) 70vw, 240px"
                    className="h-full w-full object-contain"
                  />
                </div>
                <span className="absolute top-3 -left-3 rounded-md bg-brand-lime px-3 py-1.5 text-[15px] font-semibold text-grey-1">
                  {badge}
                </span>
              </div>

              <h3 className="mt-5 text-[19px] font-medium text-white">
                {title}
              </h3>
              <hr className="mt-3 border-white/12" />
              <p className="mt-4 text-[15px] leading-[24px] text-white/75">
                {body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
