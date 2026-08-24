import Image from "next/image";
import { ourPurpose } from "@/lib/assets";
import { purposeParagraphs } from "@/lib/about";
import { shell } from "@/lib/content";
import { SectionHeading } from "@/components/ui/section-heading";

/** Faint star field scattered over the grid, as drawn. */
const sparks = [
  "top-[6%] left-[2%]",
  "top-[10%] left-[11%]",
  "top-[4%] left-[18%]",
  "top-[26%] left-[6%]",
  "top-[16%] right-[9%]",
  "top-[6%] right-[4%]",
  "top-[22%] right-[16%]",
  "top-[30%] right-[3%]",
];

export function AboutPurpose() {
  return (
    <section
      id="our-purpose"
      aria-labelledby="purpose-heading"
      className="relative isolate overflow-hidden bg-brand-primary py-16 lg:py-20"
    >
      <div className="grid-lines absolute inset-0 -z-10" aria-hidden />
      {sparks.map((pos) => (
        <span
          key={pos}
          aria-hidden
          className={`absolute -z-10 size-1 rounded-full bg-white/25 ${pos}`}
        />
      ))}

      <div className={shell}>
        <SectionHeading
          eyebrow="Our purpose"
          lead="Moving From Short-Term Fixes to Lasting Impact"
          tone="dark"
          headingId="purpose-heading"
        />

        <div className="mt-11 grid gap-6 lg:grid-cols-[minmax(0,1fr)_336px] lg:items-stretch">
          <div className="space-y-5 rounded-panel bg-white/8 px-8 py-10 text-center lg:px-12">
            {purposeParagraphs.map((text) => (
              <p key={text} className="text-[15px] leading-[26px] text-white/85">
                {text}
              </p>
            ))}
          </div>

          <div className="relative aspect-[336/282] overflow-hidden rounded-panel ring-1 ring-white/10 lg:aspect-auto">
            <Image
              src={ourPurpose}
              alt="A luminous green leaf rising from concentric rings of light"
              fill
              placeholder="blur"
              sizes="(max-width: 1023px) 92vw, 336px"
              className="object-cover"
            />
          </div>
        </div>

        {/* Decorative statement, deliberately low-contrast in the design. */}
        <p
          aria-hidden
          className="mt-14 text-center text-[38px] leading-none font-bold tracking-[-0.02em] text-[#0a9e31] sm:text-[54px] lg:mt-16 lg:text-[68px]"
        >
          Smart Hygiene. Sustainable Planet.
        </p>
      </div>
    </section>
  );
}
