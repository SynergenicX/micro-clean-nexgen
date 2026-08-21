import Image from "next/image";
import { challengeCollage } from "@/lib/assets";
import { shell } from "@/lib/content";
import { challengePoints } from "@/lib/sections";
import { CheckIcon } from "@/components/ui/check-item";
import { SectionHeading } from "@/components/ui/section-heading";

export function Challenge() {
  return (
    <section
      id="the-challenge"
      aria-labelledby="challenge-heading"
      className="bg-surface-alt py-16 lg:py-20 defer-paint lg:[--defer-h:667px]"
    >
      <div className={shell}>
        <SectionHeading
          eyebrow="The challenge"
          lead="Traditional Cleaning"
          highlight="Uses More Than It Should"
          highlightTone="danger"
          headingId="challenge-heading"
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-12">
          <div>
            <p className="max-w-[460px] text-[17px] leading-[1.45] text-grey-2">
              Conventional cleaning systems can consume significant amounts of
              water and electricity while creating chemical waste, operational
              costs and environmental impact.
            </p>

            <div className="mt-9 rounded-panel border border-[#f9b9b9] bg-white px-7 py-7 lg:max-w-[500px]">
              <h3 className="text-[15px] font-bold text-brand-primary">
                Organisations also face additional challenges including:
              </h3>
              <hr className="mt-4 border-hairline" />
              <ul className="mt-1">
                {challengePoints.map((point) => (
                  <li key={point} className="flex items-start gap-3 py-[7px]">
                    <CheckIcon tone="red" className="mt-0.5 size-[17px]" />
                    <span className="text-[15px] text-grey-3">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Three photos stacked as in the design: one plate behind, one
              lifted top-left, one lifted bottom-right. */}
          <div className="relative mx-auto w-full max-w-[605px] pt-8 pb-10 pl-6 sm:pt-10 sm:pb-14 sm:pl-14 lg:pt-0">
            <div className="overflow-hidden rounded-panel bg-white p-2 shadow-[0_18px_40px_-24px_rgb(19_57_48/0.22)]">
              <Image
                src={challengeCollage.back.src}
                alt={challengeCollage.back.alt}
                placeholder="blur"
                sizes="(max-width: 1023px) 92vw, 510px"
                className="aspect-[510/415] w-full rounded-[14px] object-cover"
              />
            </div>

            <div className="absolute top-0 -left-1 w-[42%] rounded-panel bg-white p-2 shadow-[0_18px_40px_-20px_rgb(19_57_48/0.28)] sm:top-2 sm:left-0">
              <Image
                src={challengeCollage.front.src}
                alt={challengeCollage.front.alt}
                placeholder="blur"
                sizes="(max-width: 1023px) 40vw, 225px"
                className="aspect-[225/210] w-full rounded-[12px] object-cover"
              />
            </div>

            <div className="absolute -right-1 bottom-2 w-[40%] rounded-panel bg-white p-2 shadow-[0_18px_40px_-20px_rgb(19_57_48/0.28)] sm:right-0 sm:bottom-6">
              <Image
                src={challengeCollage.inset.src}
                alt={challengeCollage.inset.alt}
                placeholder="blur"
                sizes="(max-width: 1023px) 38vw, 215px"
                className="aspect-[215/205] w-full rounded-[12px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
