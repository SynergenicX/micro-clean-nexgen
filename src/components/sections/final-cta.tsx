import Link from "next/link";
import { shell } from "@/lib/content";
import { ChevronRightIcon } from "@/components/ui/icons";

/**
 * Both buttons are 48px tall with a 10px radius and a 16px semibold label, and
 * they sit only 4px apart — measured off the design rather than reusing the
 * page's default button rhythm.
 */
const ctaButton =
  "group inline-flex h-12 items-center justify-center gap-2.5 rounded-btn px-6 text-base font-semibold whitespace-nowrap transition-colors duration-200";

export function FinalCta() {
  return (
    <section
      id="contact"
      aria-labelledby="cta-heading"
      className="py-16 lg:py-20 defer-paint lg:[--defer-h:401px]"
    >
      <div className={shell}>
        <div className="cta-mesh rounded-panel px-6 py-16 text-center sm:px-12 lg:py-[76px]">
          <h2
            id="cta-heading"
            className="text-[32px] leading-[1.1] font-bold tracking-[-0.02em] text-white sm:text-[44px] lg:text-[58px]"
          >
            Ready to Evaluate MCN Technology?
          </h2>
          <p className="mx-auto mt-6 max-w-[880px] text-[17px] leading-[1.6] text-white sm:text-[19px] lg:text-[21px] lg:leading-[1.75]">
            Arrange a product demonstration, technical discussion or site
            assessment to explore how Micro Clean NexGen can support your
            organisation.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-1">
            <Link
              href="#contact"
              className={`${ctaButton} bg-brand-lime text-black-3 hover:bg-[#8ae63f]`}
            >
              Request a Demo
              <ChevronRightIcon className="size-[18px] transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="#contact"
              className={`${ctaButton} border-2 border-brand-lime text-brand-lime hover:bg-brand-lime/12`}
            >
              Book a Site Assessment
              <ChevronRightIcon className="size-[18px] transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
