import Link from "next/link";
import { shell } from "@/lib/content";
import { ChevronRightIcon } from "@/components/ui/icons";

const ctaButton =
  "group inline-flex h-12 items-center justify-center gap-2.5 rounded-btn px-6 text-base font-semibold whitespace-nowrap transition-colors duration-200";

export function PartnershipsCta() {
  return (
    <section
      id="partner-with-nexgen"
      aria-labelledby="partnerships-cta-heading"
      className="py-16 defer-paint sm:py-20 lg:[--defer-h:560px]"
    >
      <div className={shell}>
        <div className="reveal rounded-panel cta-mesh-amber px-6 py-14 text-center shadow-[0_24px_60px_-30px_rgb(64_51_255/0.18)] sm:px-12 lg:py-[88px]">
          <p className="font-mono text-[14px] tracking-[0.12em] text-white uppercase sm:text-[16px]">
            Partner with NexGen
          </p>
          <h2
            id="partnerships-cta-heading"
            className="mx-auto mt-4 max-w-[1020px] text-[32px] leading-[1.14] font-medium tracking-[-0.02em] text-white sm:text-[46px] lg:text-[60px]"
          >
            Help Bring Autonomous Hygiene to More Buildings
          </h2>
          <p className="mx-auto mt-5 max-w-[860px] text-[17px] leading-[1.6] text-white sm:text-[20px] lg:text-[24px] lg:leading-[1.5]">
            Explore commercial deployment, technology collaboration and regional
            growth opportunities with NexGen Robotics as we advance our platform
            for healthier buildings.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link
              href="#opportunities"
              className={`${ctaButton} bg-brand-lime text-black-3 hover:bg-[#8ae63f]`}
            >
              Explore Partnership Opportunities
              <ChevronRightIcon className="size-[18px] transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/contact#partnerships"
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
