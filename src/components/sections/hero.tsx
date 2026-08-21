import Image from "next/image";
import { heroMachines } from "@/lib/assets";
import { shell } from "@/lib/content";
import { ButtonLink } from "@/components/ui/button";
import { ChevronRightIcon } from "@/components/ui/icons";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading">
      <div
        className={`${shell} grid gap-y-10 pt-12 lg:grid-cols-[minmax(0,1fr)_43%] lg:items-center lg:gap-x-10 lg:pt-20 xl:grid-cols-[minmax(0,1fr)_534px] xl:gap-x-0`}
      >
        <div className="lg:pb-20">
          <p className="text-[17px] font-bold tracking-[0.02em] text-brand-green uppercase sm:text-[18px]">
            The future of smart hygiene
          </p>

          <h1
            id="hero-heading"
            className="mt-4 text-[34px] leading-[1.08] font-bold tracking-[-0.02em] text-grey-2 sm:text-[48px] lg:mt-5 lg:text-[52px] xl:text-[60px]"
          >
            Smarter Steam.
            <span className="mt-1 block text-[42px] font-extrabold text-brand-primary sm:text-[60px] lg:text-[64px] xl:text-[80px]">
              Cleaner Future
              <span className="text-brand-lime">.</span>
            </span>
          </h1>

          <p className="mt-6 max-w-[600px] text-[17px] leading-[1.4] text-grey-3 sm:text-[18px]">
            Micro Clean NexGen develops AI-driven steam robots and commercial
            cleaning systems for chemical-free disinfection, intelligent hygiene
            management and more sustainable operations.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#what-we-do" variant="solidLime">
              Explore Our Solutions
              <ChevronRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </ButtonLink>
            <ButtonLink href="#contact" variant="outlineLime">
              Request a Demo
              <ChevronRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </ButtonLink>
          </div>

          <p className="mt-6 text-[15px] text-grey-3">
            AI-driven steam technology for commercial, healthcare, industrial
            and public-sector environments.
          </p>
        </div>

        {/* Sits flush on the section rule, exactly as in the design. */}
        <div className="relative aspect-square w-full self-end overflow-hidden rounded-card bg-linear-to-br from-[#fcfcfc] to-[#f4f5f6]">
          <Image
            src={heroMachines}
            alt="MCN Ultra commercial steam cleaner alongside the MCN MedSteam disinfection robot, rated at 92% efficiency"
            fill
            priority
            quality={85}
            sizes="(max-width: 1023px) 92vw, (max-width: 1279px) 43vw, 534px"
            className="scale-[1.04] object-cover object-[81%_100%]"
          />
        </div>
      </div>
    </section>
  );
}
