import Link from "next/link";
import { shell } from "@/lib/content";
import { ChevronRightIcon } from "@/components/ui/icons";

const ctaButton =
  "group inline-flex h-12 items-center justify-center gap-2.5 rounded-btn px-6 text-base font-semibold whitespace-nowrap transition-colors duration-200";

export function PartnershipsCta() {
  return (
    <section
      id="contact"
      aria-labelledby="partnerships-cta-heading"
      className="py-16 lg:py-20"
    >
      <div className={shell}>
        <div className="cta-mesh-amber rounded-panel px-6 py-16 text-center sm:px-12 lg:py-[76px]">
          <h2
            id="partnerships-cta-heading"
            className="mx-auto max-w-[900px] text-[32px] leading-[1.14] font-bold tracking-[-0.02em] text-white sm:text-[44px] lg:text-[52px]"
          >
            Let&rsquo;s Build the Next Clean-Tech Deployment Together
          </h2>
          <p className="mx-auto mt-6 max-w-[900px] text-[17px] leading-[1.6] text-white sm:text-[19px] lg:text-[20px] lg:leading-[1.7]">
            Whether you represent a public organisation, commercial operator,
            technology company or innovation ecosystem, we welcome opportunities
            to validate and scale smarter cleaning solutions.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="#contact"
              className={`${ctaButton} bg-brand-lime text-black-3 hover:bg-[#8ae63f]`}
            >
              Start a Partnership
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
