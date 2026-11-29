import { shell } from "@/lib/content";
import { deliveryModels } from "@/lib/what-we-do";
import { Eyebrow } from "@/components/ui/eyebrow";

export function WwdDelivery() {
  return (
    <section
      id="delivery-model"
      aria-labelledby="delivery-heading"
      className="bg-surface-mint py-14 defer-paint sm:py-20 lg:[--defer-h:600px]"
    >
      <div className={shell}>
        <div className="reveal text-center">
          <Eyebrow>Our delivery model</Eyebrow>
          <h2
            id="delivery-heading"
            className="mt-6 text-[28px] leading-[1.18] font-bold tracking-[-0.01em] text-black-2 sm:text-[38px] lg:text-[46px]"
          >
            Flexible Solutions for Modern Facilities
          </h2>
          <p className="mx-auto mt-5 max-w-[900px] text-[16px] leading-[1.6] text-grey-2 sm:text-[18px]">
            NexGen&apos;s business model combines equipment sales with recurring
            services and building intelligence software.
          </p>
        </div>

        <ol className="mx-auto mt-20 grid max-w-[560px] gap-x-8 gap-y-20 lg:mt-24 lg:max-w-none lg:grid-cols-3">
          {deliveryModels.map(({ step, title, chip, body }) => (
            <li
              key={step}
              className="reveal group relative rounded-panel border border-grey-5 bg-white px-6 pt-14 pb-8 text-center transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-26px_rgb(74_163_0/0.5)]"
            >
              <span className="absolute -top-[48px] left-1/2 grid size-[98px] -translate-x-1/2 place-items-center rounded-full border-[8px] border-white bg-linear-to-b from-[#6ecc12] to-[#4aa300] text-[32px] font-semibold text-white shadow-[0_6px_16px_-6px_rgb(74_163_0/0.6)] ring-1 ring-grey-5 transition-transform duration-300 group-hover:scale-105">
                {step}
              </span>
              <h3 className="text-[20px] font-medium text-grey-1 sm:text-[21px]">
                {title}
              </h3>
              <p className="mt-3 inline-block rounded-full bg-[#ecedf2] px-3 py-1 text-[14px] text-grey-2">
                {chip}
              </p>
              <hr className="mt-3 border-grey-5" />
              <p className="mt-3 text-[15px] leading-[1.6] text-grey-3 sm:text-[16px]">
                {body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
