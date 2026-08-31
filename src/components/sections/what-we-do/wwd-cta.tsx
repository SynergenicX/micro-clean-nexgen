import Link from "next/link";
import { shell } from "@/lib/content";
import { ChevronRightIcon } from "@/components/ui/icons";

const ctaButton =
  "group inline-flex h-12 items-center justify-center gap-2.5 rounded-btn px-6 text-base font-semibold whitespace-nowrap transition-colors duration-200";

export function WwdCta() {
  return (
    <section
      id="contact"
      aria-labelledby="wwd-cta-heading"
      className="py-16 lg:py-20"
    >
      <div className={shell}>
        <div className="cta-mesh-violet rounded-panel px-6 py-16 text-center sm:px-12 lg:py-[76px]">
          <h2
            id="wwd-cta-heading"
            className="mx-auto max-w-[1000px] text-[32px] leading-[1.14] font-bold tracking-[-0.02em] text-white sm:text-[44px] lg:text-[52px]"
          >
            Find the Right MCN Solution for Your Operation
          </h2>
          <p className="mx-auto mt-6 max-w-[900px] text-[17px] leading-[1.6] text-white sm:text-[19px] lg:text-[20px] lg:leading-[1.7]">
            Whether you need intelligent cleaning equipment, professional
            steam-cleaning services or connected cleaning technology, Micro
            Clean NexGen can help identify the right approach for your
            environment.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className={`${ctaButton} bg-brand-lime text-black-3 hover:bg-[#8ae63f]`}
            >
              Request a Demo
              <ChevronRightIcon className="size-[18px] transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/contact"
              className={`${ctaButton} border-2 border-brand-lime text-brand-lime hover:bg-brand-lime/12`}
            >
              Discuss Your Cleaning Requirements
              <ChevronRightIcon className="size-[18px] transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
