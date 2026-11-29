import { shell } from "@/lib/content";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ChevronRightIcon } from "@/components/ui/icons";

export function PartnershipsHero() {
  return (
    <section
      aria-labelledby="partnerships-hero-heading"
      className="pt-8 sm:pt-12 lg:pt-20"
    >
      <div className={shell}>
        <div className="relative overflow-hidden rounded-panel bg-surface-panel grid-lines-light px-5 py-12 text-center sm:px-12 sm:py-14 lg:py-[48px]">
          {/* Soft lime glow drifting behind the headline. */}
          <div
            aria-hidden
            className="drift pointer-events-none absolute -top-24 left-1/2 h-64 w-[70%] -translate-x-1/2 rounded-full bg-brand-lime/10 blur-3xl"
          />

          <div className="reveal relative">
            <Eyebrow variant="outlined">Partnerships</Eyebrow>

            <h1
              id="partnerships-hero-heading"
              className="mx-auto mt-7 max-w-[1140px] text-[32px] leading-[1.14] font-bold tracking-[-0.02em] text-balance text-grey-1 sm:text-[42px] lg:text-[50px]"
            >
              Building the Future of Healthy Buildings Together
            </h1>

            <div className="mx-auto mt-6 max-w-[700px] space-y-5 text-[16px] leading-[1.65] text-grey-2">
              <p>
                NexGen Robotics is advancing autonomous hygiene through
                government pilots, strategic relationships and opportunities for
                commercial deployment.
              </p>
              <p>
                Our focus is on bringing intelligent cleaning, steam technology,
                air quality and sustainable facility operations into real-world
                buildings.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap justify-center gap-3 sm:gap-7">
              <ButtonLink href="#opportunities" variant="solidLime">
                Explore Partnership Opportunities
                <ChevronRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </ButtonLink>
              <ButtonLink
                href="/contact#partnerships"
                variant="outlineLime"
                className="border-2"
              >
                Contact Our Team
                <ChevronRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
