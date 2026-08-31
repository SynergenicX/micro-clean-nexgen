import { shell } from "@/lib/content";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ChevronRightIcon } from "@/components/ui/icons";

export function WwdHero() {
  return (
    <section aria-labelledby="wwd-hero-heading" className="pt-10 lg:pt-[80px]">
      <div className={shell}>
        <div className="grid-lines-light rounded-panel bg-surface-panel px-6 py-14 text-center sm:px-12 lg:py-[68px]">
          <Eyebrow variant="outlined">What we do</Eyebrow>

          <h1
            id="wwd-hero-heading"
            className="mt-8 text-[30px] leading-[1.16] font-bold tracking-[-0.02em] text-grey-1 sm:text-[40px] lg:text-[46px]"
          >
            Intelligent Cleaning.
            <span className="mt-1 block">Built for Real-World Operations.</span>
          </h1>

          <div className="mx-auto mt-6 max-w-[760px] space-y-6">
            <p className="text-[15px] leading-[26px] text-grey-3">
              Micro Clean NexGen develops intelligent steam-cleaning products
              and delivers professional steam-cleaning services for commercial,
              industrial and public-sector environments.
            </p>
            <p className="text-[15px] leading-[26px] text-grey-3">
              Our work combines advanced steam technology, intelligent
              automation and connected data to support more efficient and
              measurable cleaning operations.
            </p>
          </div>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <ButtonLink href="#products" variant="solidLime">
              Explore Our Products
              <ChevronRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </ButtonLink>
            <ButtonLink href="#services" variant="outlineLime">
              Explore Our Services
              <ChevronRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
