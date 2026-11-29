import Image from "next/image";
import { brand, homeImages } from "@/lib/assets";
import { shell } from "@/lib/content";
import { platformSupports } from "@/lib/home";
import { ButtonLink } from "@/components/ui/button";
import { CheckIcon } from "@/components/ui/check-item";
import { SectionHeading } from "@/components/ui/section-heading";
import { ChevronRightIcon } from "@/components/ui/icons";

export function HomeIntelligence() {
  return (
    <section
      id="building-intelligence"
      aria-labelledby="intelligence-heading"
      className="relative isolate overflow-hidden bg-brand-deep py-14 defer-paint sm:py-20 lg:[--defer-h:700px]"
    >
      <div className="absolute inset-0 -z-10 grid-lines" aria-hidden />

      <div className={shell}>
        <div className="reveal">
          <SectionHeading
            eyebrow="Building intelligence"
            lead="Operational Visibility"
            highlight="Beyond the Robot"
            highlightTone="lime"
            tone="dark"
            headingId="intelligence-heading"
          />
        </div>

        <div className="mt-10 grid gap-8 lg:mt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,505px)] lg:items-start lg:gap-8">
          <div className="reveal">
            <p className="max-w-[700px] text-[17px] leading-[1.6] text-white sm:text-[18px]">
              NexGen connects robotic operations with fleet, hygiene and
              environmental data to give organisations greater visibility across
              their facilities.
            </p>

            <div className="mt-8 rounded-[24px] bg-black/35 p-6 ring-1 ring-white/5 sm:p-7">
              <h3 className="text-[21px] font-medium text-white sm:text-[23px]">
                The platform can support:
              </h3>
              <ul className="mt-4 grid gap-x-4 sm:grid-cols-2">
                {platformSupports.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 border-b border-white/10 py-3.5 text-[16px] text-white"
                  >
                    <CheckIcon className="size-[19px]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Mint plate with the white card set into its lower right. */}
          <div className="reveal rounded-[28px] bg-[#bcfcdc] pt-8 pl-8 sm:pt-10 sm:pl-12">
            <div className="rounded-tl-[22px] rounded-br-[28px] bg-white p-5 pr-0 sm:p-6 sm:pr-0">
              <div className="flex items-center gap-3 pr-5">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-black-1">
                  <Image
                    src={brand.markWhite}
                    alt=""
                    sizes="28px"
                    className="h-auto w-7"
                  />
                </span>
                <h3 className="font-serif text-[20px] font-semibold text-black-2 sm:text-[22px]">
                  Connected Intelligence
                </h3>
              </div>

              <div className="mt-5 overflow-hidden rounded-l-lg">
                <Image
                  src={homeImages.intelligenceCity}
                  alt="A green, connected business district with data links between the buildings"
                  sizes="(max-width: 1023px) 85vw, 420px"
                  className="aspect-[420/80] w-full object-cover"
                />
              </div>

              <p className="mt-2 mr-5 rounded-md bg-surface-panel p-4 text-[15px] leading-[1.45] text-grey-2 sm:text-[16px]">
                From robot activity to building-level reporting, NexGen helps
                organisations understand how their autonomous hygiene systems
                are performing.
              </p>

              <ButtonLink href="/what-we-do" className="mt-3">
                Explore Building Intelligence
                <ChevronRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
