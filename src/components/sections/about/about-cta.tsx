import Link from "next/link";
import { shell } from "@/lib/content";
import { ChevronRightIcon } from "@/components/ui/icons";

const ctaButton =
  "group inline-flex h-12 items-center justify-center gap-2.5 rounded-btn px-6 text-base font-semibold whitespace-nowrap transition-colors duration-200";

export function AboutCta() {
  return (
    <section
      id="contact"
      aria-labelledby="about-cta-heading"
      className="py-16 lg:py-20"
    >
      <div className={shell}>
        <div className="cta-mesh-teal rounded-panel px-6 py-16 text-center sm:px-12 lg:py-[76px]">
          <h2
            id="about-cta-heading"
            className="text-[32px] leading-[1.1] font-bold tracking-[-0.02em] text-white sm:text-[44px] lg:text-[56px]"
          >
            Building a Smarter, Cleaner Future
          </h2>
          <p className="mx-auto mt-6 max-w-[900px] text-[17px] leading-[1.6] text-white sm:text-[19px] lg:text-[21px] lg:leading-[1.7]">
            Discover how Micro Clean NexGen combines intelligent cleaning
            products, professional steam-cleaning services and connected
            technology to support the next generation of cleaning operations.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/#what-we-offer"
              className={`${ctaButton} bg-brand-lime text-black-3 hover:bg-[#8ae63f]`}
            >
              Explore What We Do
              <ChevronRightIcon className="size-[18px] transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/#contact"
              className={`${ctaButton} border-2 border-brand-lime text-brand-lime hover:bg-brand-lime/12`}
            >
              Contact Us
              <ChevronRightIcon className="size-[18px] transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
