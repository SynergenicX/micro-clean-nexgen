import Image from "next/image";
import { productLineup } from "@/lib/assets";
import { shell } from "@/lib/content";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ChevronRightIcon, PlayIcon } from "@/components/ui/icons";

const paragraphs = [
  "Micro Clean NexGen is a clean-technology company developing intelligent steam-cleaning robots and commercial cleaning machines.",
  "Our technology brings together steam cleaning, air treatment, AI-Edge computing, IoT connectivity and environmental data to create an integrated hygiene platform for businesses, governments and public organisations.",
  "We are moving cleaning operations away from short-term, resource-intensive methods towards smarter, measurable and more sustainable systems.",
];

export function WhoWeAre() {
  return (
    <section id="who-we-are" aria-labelledby="who-we-are-heading" className="py-16 lg:py-20">
      <div className={shell}>
        <div className="overflow-hidden rounded-panel border border-hairline bg-white shadow-[0_1px_2px_rgb(0_0_0/0.03),0_18px_40px_-24px_rgb(19_57_48/0.12)]">
          <div className="px-5 pt-12 text-center sm:px-10 lg:pt-15">
            <Eyebrow>Who we are</Eyebrow>

            <h2
              id="who-we-are-heading"
              className="mt-6 text-[28px] leading-[1.18] font-bold tracking-[-0.01em] text-black-2 sm:text-[36px] lg:text-[44px]"
            >
              Building the Future of{" "}
              <span className="inline-block rounded-lg bg-surface-muted px-3 py-1 leading-[1.22] text-brand-green lg:px-4">
                Smart Hygiene
              </span>
            </h2>

            <div className="mx-auto mt-6 max-w-[980px] space-y-3">
              {paragraphs.map((text) => (
                <p key={text} className="text-[15px] leading-[26px] text-grey-3">
                  {text}
                </p>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <ButtonLink href="#who-we-are" variant="solid">
                Discover Micro Clean NexGen
                <ChevronRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </ButtonLink>
              <ButtonLink href="#video" variant="outline">
                <PlayIcon className="size-3.5" />
                Watch video
              </ButtonLink>
            </div>
          </div>

          {/* Full-bleed lineup, flush to the card's bottom edge. */}
          <figure className="relative mt-8 aspect-[1240/417]">
            <Image
              src={productLineup}
              alt="The Micro Clean NexGen range: MCN DustSteam tracked robot, MCN MedSteam UV disinfection robot, MCN Ultra steam cleaner and the hydrogen-lithium MicroClean MCN Ultra cart"
              fill
              placeholder="blur"
              sizes="(max-width: 1300px) 100vw, 1240px"
              className="object-cover object-[50%_76%]"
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
