import Image from "next/image";
import { purposeParagraphs } from "@/lib/about";
import { shell } from "@/lib/content";
import { aboutImages } from "@/lib/images/about";
import { SectionHeading } from "@/components/ui/section-heading";

const dots = [
  { left: "1.7%", top: "6%", delay: "0s" },
  { left: "5.3%", top: "10%", delay: "1.1s" },
  { left: "7.8%", top: "19%", delay: "2.3s" },
  { left: "10.9%", top: "18%", delay: "0.7s" },
  { left: "12%", top: "27%", delay: "3s" },
  { left: "17.5%", top: "33%", delay: "1.6s" },
  { left: "82%", top: "40%", delay: "2.7s" },
  { left: "87.5%", top: "14%", delay: "0.4s" },
  { left: "90%", top: "22%", delay: "1.9s" },
  { left: "94.2%", top: "11%", delay: "3.4s" },
  { left: "98.8%", top: "12%", delay: "2.2s" },
];

export function AboutPurpose() {
  return (
    <section
      id="our-purpose"
      aria-labelledby="purpose-heading"
      className="relative isolate overflow-hidden bg-brand-primary py-14 defer-paint sm:py-20 lg:[--defer-h:780px]"
    >
      <div
        className="absolute inset-0 -z-10 grid-lines opacity-80"
        aria-hidden
      />
      <div aria-hidden className="absolute inset-0 -z-10">
        {dots.map((d) => (
          <span
            key={`${d.left}-${d.top}`}
            className="drift absolute size-1 rounded-full bg-white/70"
            style={{ left: d.left, top: d.top, animationDelay: d.delay }}
          />
        ))}
      </div>

      <div className={shell}>
        <div className="reveal">
          <SectionHeading
            eyebrow="Our purpose"
            lead="Moving Beyond Cleaning to Healthier Buildings"
            tone="dark"
            headingId="purpose-heading"
          />
        </div>

        <div className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_337px] lg:gap-8">
          <div className="reveal flex items-center rounded-panel bg-white/[0.08] px-6 py-10 text-center ring-1 ring-white/[0.06] backdrop-blur-[2px] sm:px-10 lg:py-12">
            <div className="space-y-5 text-[16px] leading-[1.65] text-white sm:text-[17px]">
              {purposeParagraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </div>

          <div className="reveal mx-auto w-full max-w-[420px] lg:max-w-none">
            <Image
              src={aboutImages.purpose}
              alt="A glowing green leaf rising from a ripple of light above a dark globe"
              sizes="(max-width: 1023px) 420px, 337px"
              className="h-full w-full rounded-panel object-cover shadow-[0_0_40px_-6px_rgb(88_194_0/0.45)]"
            />
          </div>
        </div>

        <p className="reveal mt-14 text-center text-[30px] leading-[1.2] font-bold tracking-[-0.01em] sm:text-[40px] lg:mt-20 lg:text-[54px]">
          <span className="text-sweep">
            Healthy Buildings. Powered by Intelligence.
          </span>
        </p>
      </div>
    </section>
  );
}
