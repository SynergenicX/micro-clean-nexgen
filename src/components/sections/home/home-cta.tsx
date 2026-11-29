import Link from "next/link";
import { shell } from "@/lib/content";
import { ChevronRightIcon } from "@/components/ui/icons";

export function HomeCta() {
  return (
    <section
      id="contact"
      aria-labelledby="cta-heading"
      className="py-14 defer-paint sm:py-20 lg:[--defer-h:390px]"
    >
      <div className={shell}>
        <div className="reveal rounded-panel cta-mesh px-6 py-14 text-center shadow-[0_24px_60px_-30px_rgb(64_51_255/0.18)] sm:px-12 lg:py-[84px]">
          <h2
            id="cta-heading"
            className="text-[32px] leading-[1.12] font-medium tracking-[-0.02em] text-white sm:text-[44px] lg:text-[60px]"
          >
            Ready to Evaluate NexGen Robotics?
          </h2>
          <p className="mx-auto mt-5 max-w-[900px] text-[17px] leading-[1.6] text-white sm:text-[20px] lg:text-[24px]">
            Explore how autonomous hygiene robotics, air-quality management and
            connected building intelligence can support your facility.
          </p>

          <div className="mt-9 flex justify-center">
            <Link
              href="/contact"
              className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-btn bg-brand-lime px-6 text-base font-semibold whitespace-nowrap text-black-3 transition-colors duration-200 hover:bg-[#8ae63f]"
            >
              Request a Demo
              <ChevronRightIcon className="size-[18px] transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
