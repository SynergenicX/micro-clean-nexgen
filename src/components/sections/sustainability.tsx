import Image from "next/image";
import { carbonIq, carbonIqBadge } from "@/lib/assets";
import { shell } from "@/lib/content";
import { sustainabilityPoints } from "@/lib/sections";
import { ButtonLink } from "@/components/ui/button";
import { CheckIcon } from "@/components/ui/check-item";
import { SectionHeading } from "@/components/ui/section-heading";
import { ChevronRightIcon } from "@/components/ui/icons";

export function Sustainability() {
  return (
    <section
      id="sustainability"
      aria-labelledby="sustainability-heading"
      className="relative isolate overflow-hidden bg-brand-deep py-16 lg:py-20 defer-paint lg:[--defer-h:561px]"
    >
      <div className="grid-lines absolute inset-0 -z-10" aria-hidden />

      <div className={shell}>
        <SectionHeading
          eyebrow="Sustainable operations"
          lead="Environmental Visibility with"
          highlight="Carbon IQ"
          highlightTone="lime"
          align="left"
          tone="dark"
          headingId="sustainability-heading"
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_505px] lg:items-start lg:gap-9">
          <div>
            <p className="max-w-[700px] text-[17px] leading-[1.45] text-white/85">
              Micro Clean NexGen is designed to help organisations improve
              cleaning performance while monitoring resource use and
              environmental impact.
            </p>

            <div className="mt-9 rounded-panel border border-brand-deep-sunken bg-brand-deep-raised px-7 py-7">
              <h3 className="text-xl font-semibold text-white">
                The platform can support:
              </h3>
              <ul className="mt-3 grid sm:grid-cols-2 sm:gap-x-9">
                {sustainabilityPoints.map((point, i) => (
                  <li
                    key={point}
                    className={`flex items-start gap-3 border-b border-white/10 py-3.5 ${
                      i === sustainabilityPoints.length - 1
                        ? "sm:border-b-0"
                        : ""
                    }`}
                  >
                    <CheckIcon className="mt-px size-[18px]" />
                    <span className="text-[15px] text-white/85">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Jade plate with the product card lifted off its top-right. */}
          <div className="rounded-panel bg-surface-jade pt-6 pr-0 pb-0 pl-6">
            <div className="overflow-hidden rounded-panel bg-white shadow-[0_18px_40px_-24px_rgb(0_0_0/0.35)]">
              <div className="flex items-center gap-3 px-6 py-5">
                {/* Supplied badge: the green disc sits inside a black ring. */}
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-black-2">
                  <Image src={carbonIqBadge} alt="" width={28} height={28} />
                </span>
                {/* The design sets this one label in a serif face. */}
                <h3 className="font-serif text-xl font-normal text-black-2">
                  Carbon IQ feature
                </h3>
              </div>
              <hr className="border-hairline" />

              <Image
                src={carbonIq}
                alt="Carbon IQ dashboard artwork showing leaves and a rising performance chart"
                placeholder="blur"
                sizes="(max-width: 1023px) 92vw, 425px"
                className="aspect-[425/95] w-full object-cover"
              />

              <p className="bg-surface-muted px-6 py-5 text-[15px] leading-[24px] text-grey-2">
                Carbon IQ connects equipment data with environmental reporting,
                allowing organisations to monitor performance per cleaning cycle
                and export operational records.
              </p>

              <div className="px-6 pt-1 pb-6">
                <ButtonLink href="#contact" variant="solid" size="sm">
                  Discover Carbon IQ
                  <ChevronRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
