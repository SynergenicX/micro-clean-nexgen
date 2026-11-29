import { shell } from "@/lib/content";
import { Eyebrow } from "@/components/ui/eyebrow";

export function ContactHero() {
  return (
    <section
      aria-labelledby="contact-hero-heading"
      className="pt-8 sm:pt-12 lg:pt-20"
    >
      <div className={shell}>
        <div className="relative overflow-hidden rounded-panel bg-surface-panel grid-lines-light px-5 py-12 text-center sm:px-12 sm:py-14 lg:pt-[48px] lg:pb-[84px]">
          <div
            aria-hidden
            className="drift pointer-events-none absolute -top-24 left-1/2 h-64 w-[60%] -translate-x-1/2 rounded-full bg-brand-lime/10 blur-3xl"
          />
          <div className="reveal relative">
            <Eyebrow variant="outlined">Contact us</Eyebrow>
            <h1
              id="contact-hero-heading"
              className="mt-7 text-[34px] leading-[1.14] font-bold tracking-[-0.02em] text-grey-1 sm:text-[44px] lg:text-[50px]"
            >
              How Can We Help?
            </h1>
            <p className="mx-auto mt-5 max-w-[720px] text-[16px] leading-[1.6] text-grey-2">
              Choose the type of enquiry below and send the relevant details to
              our team.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
