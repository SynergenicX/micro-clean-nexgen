import { shell } from "@/lib/content";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ChevronRightIcon } from "@/components/ui/icons";

export function AboutHero() {
  return (
    <section aria-labelledby="about-hero-heading" className="pt-10 lg:pt-[80px]">
      <div className={shell}>
        <div className="grid-lines-light rounded-panel bg-surface-panel px-6 py-16 text-center sm:px-12 lg:py-[76px]">
          <Eyebrow variant="outlined">About Micro Clean NexGen</Eyebrow>

          <h1
            id="about-hero-heading"
            className="mt-8 text-[30px] leading-[1.14] font-bold tracking-[-0.02em] text-grey-1 sm:text-[40px] lg:text-[46px]"
          >
            Redefining Cleaning Through Clean Technology
          </h1>

          <div className="mx-auto mt-6 max-w-[740px] space-y-6">
            <p className="text-[15px] leading-[26px] text-grey-3">
              Micro Clean NexGen develops intelligent steam-cleaning products
              and delivers professional steam-cleaning solutions for commercial,
              industrial and public-sector environments.
            </p>
            <p className="text-[15px] leading-[26px] text-grey-3">
              By combining advanced steam technology, automation and connected
              intelligence, we are building smarter and more sustainable
              approaches to professional cleaning.
            </p>
          </div>

          <div className="mt-9 flex justify-center">
            <ButtonLink href="/#what-we-offer" variant="solidLime">
              Explore What We Do
              <ChevronRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
