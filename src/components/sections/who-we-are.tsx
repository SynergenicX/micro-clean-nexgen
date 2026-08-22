import Image from "next/image";
import { productLineup } from "@/lib/assets";
import { shell } from "@/lib/content";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { ChevronRightIcon, PlayIcon } from "@/components/ui/icons";

const paragraphs = [
  "Micro Clean NexGen is a clean-technology company developing intelligent steam-cleaning products and delivering professional steam-cleaning solutions.",
  "We combine advanced steam technology, AI-driven automation, connected systems and environmental data to support safer, more efficient and more measurable cleaning operations.",
  "Our products and services are designed for commercial, industrial and public-sector environments, helping organisations move away from resource-intensive cleaning methods toward smarter and more sustainable operations.",
];

export function WhoWeAre() {
  return (
    <section
      id="who-we-are"
      aria-labelledby="who-we-are-heading"
      className="py-16 lg:py-20"
    >
      <div className={shell}>
        <div className="overflow-hidden rounded-panel border border-hairline bg-white shadow-[0_2px_10px_rgb(0_0_0/0.045),0_10px_20px_-6px_rgb(19_57_48/0.10)]">
          <div className="relative z-10 px-5 pt-12 text-center sm:px-10 lg:pt-15">
            <SectionHeading
              eyebrow="Who we are"
              highlight="Smart Cleaning Technology."
              lead="Real-World Service."
              highlightFirst
              headingId="who-we-are-heading"
            >
              <div className="mx-auto mt-6 max-w-[1000px] space-y-3">
                {paragraphs.map((text) => (
                  <p
                    key={text}
                    className="text-[15px] leading-[26px] text-grey-3"
                  >
                    {text}
                  </p>
                ))}
              </div>
            </SectionHeading>

            {/* Sits above the photo, which is pulled up behind it. */}
            <div className="mt-12 flex flex-wrap justify-center gap-3">
              <ButtonLink href="#what-we-offer" variant="solid">
                Discover Micro Clean NexGen
                <ChevronRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </ButtonLink>
              <ButtonLink href="#video" variant="outline">
                <PlayIcon className="size-3.5" />
                Watch video
              </ButtonLink>
            </div>
          </div>

          {/* Full-bleed lineup, flush to the card's bottom edge. From lg the
              negative margin lifts its bright top edge behind the buttons, as
              drawn: 48px of photo shows above them, and its top lands on the
              end of the copy rather than over it. Below lg the buttons can
              wrap to two rows, so the photo stays in normal flow. */}
          <figure className="relative mt-8 aspect-[1240/494] lg:-mt-24">
            <Image
              src={productLineup}
              alt="The Micro Clean NexGen range: MCN DustSteam tracked robot, MCN MedSteam UV disinfection robot, MCN Ultra steam cleaner and the hydrogen-lithium MicroClean MCN Ultra cart"
              fill
              placeholder="blur"
              sizes="(max-width: 1300px) 100vw, 1240px"
              className="object-cover object-[50%_63%]"
            />
            {/* Blends the photo's top edge into the white card, as drawn:
                the mockup lays white over it at ~85% opacity at the top edge,
                falling linearly to nothing at half the photo's height. Uses
                white/0 rather than transparent so the ramp cannot fade through
                grey. lg-only, matching where the photo tucks under the copy. */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 hidden h-1/2 bg-linear-to-b from-white/85 to-white/0 lg:block"
            />

            <figcaption className="absolute inset-x-0 bottom-0 bg-black-1/45 px-6 py-2.5 text-center text-[14px] leading-[21px] text-white backdrop-blur-md">
              The company positioning in the decks centres on AI-driven steam
              robots and commercial steam cleaners for chemical-free
              disinfection, supported by ESG commitments and intelligent data.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
