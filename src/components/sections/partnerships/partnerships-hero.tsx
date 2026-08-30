import { shell } from "@/lib/content";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ChevronRightIcon } from "@/components/ui/icons";

export function PartnershipsHero() {
  return (
    <section
      aria-labelledby="partnerships-hero-heading"
      className="pt-10 lg:pt-[80px]"
    >
      <div className={shell}>
        <div className="grid-lines-light rounded-panel bg-surface-panel px-6 py-14 text-center sm:px-12 lg:py-[68px]">
          <Eyebrow variant="outlined">Partnerships</Eyebrow>

          <h1
            id="partnerships-hero-heading"
            className="mt-8 text-[30px] leading-[1.14] font-bold tracking-[-0.02em] text-grey-1 sm:text-[40px] lg:text-[46px]"
          >
            Building Cleaner Futures Through Collaboration
          </h1>

          <div className="mx-auto mt-6 max-w-[740px] space-y-6">
            <p className="text-[15px] leading-[26px] text-grey-3">
              Micro Clean NexGen works with public-sector organisations,
              technology partners and innovation ecosystems to validate, develop
              and scale smarter cleaning solutions.
            </p>
            <p className="text-[15px] leading-[26px] text-grey-3">
              Our partnerships help connect real operational challenges with
              practical clean technology, intelligent automation and more
              sustainable cleaning systems.
            </p>
          </div>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <ButtonLink href="#contact" variant="solidLime">
              Partner With Us
              <ChevronRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </ButtonLink>
            <ButtonLink href="#contact" variant="outlineLime">
              Contact Our Team
              <ChevronRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
