import Image from "next/image";
import { ourVision } from "@/lib/assets";
import { visionParagraphs } from "@/lib/about";
import { shell } from "@/lib/content";
import { Eyebrow } from "@/components/ui/eyebrow";

export function AboutVision() {
  return (
    <section
      id="our-vision"
      aria-labelledby="vision-heading"
      className="pb-16 lg:pb-20"
    >
      <div className={shell}>
        <div className="text-center">
          <Eyebrow>Our vision</Eyebrow>
          <h2
            id="vision-heading"
            className="mt-6 text-[28px] leading-[1.18] font-bold tracking-[-0.01em] text-grey-1 sm:text-[36px] lg:text-[44px]"
          >
            Designing for Long-Term Impact
          </h2>
        </div>

        <div className="mt-9 grid gap-6 lg:grid-cols-[minmax(0,716px)_minmax(0,1fr)] lg:items-stretch">
          {/* Vertical green ramp, sampled off the design. */}
          <div className="space-y-6 rounded-panel bg-linear-to-b from-[#1f9912] to-[#043111] px-8 py-12 text-center sm:px-12">
            {visionParagraphs.map((text) => (
              <p key={text} className="text-[15px] leading-[26px] text-white">
                {text}
              </p>
            ))}
          </div>

          <div className="relative aspect-[516/486] overflow-hidden rounded-panel lg:aspect-auto">
            <Image
              src={ourVision}
              alt="A green city skyline ringed by renewable-energy and recycling icons around the Micro Clean mark"
              fill
              placeholder="blur"
              sizes="(max-width: 1023px) 92vw, 516px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
