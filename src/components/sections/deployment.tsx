import { shell } from "@/lib/content";
import { deploymentSteps } from "@/lib/sections";
import { Eyebrow } from "@/components/ui/eyebrow";

export function Deployment() {
  return (
    <section
      id="deployment"
      aria-labelledby="deployment-heading"
      className="bg-surface-mint py-16 lg:py-20 defer-paint lg:[--defer-h:840px]"
    >
      <div className={shell}>
        <div className="text-center">
          <Eyebrow>Product deployment</Eyebrow>
          <h2
            id="deployment-heading"
            className="mt-6 text-[28px] leading-[1.18] font-bold tracking-[-0.01em] text-black-2 sm:text-[36px] lg:text-[44px]"
          >
            From Site Assessment to Live Deployment
          </h2>
          <p className="mx-auto mt-5 max-w-[900px] text-[15px] leading-[26px] text-grey-2">
            Our deployment process is designed to make every MCN solution fit
            the real operating environment, from initial site review through
            commissioning and ongoing use.
          </p>
        </div>

        {/* Three across, then two centred: the design's 3 + 2 arrangement. */}
        <ol className="mt-24 grid gap-x-8 gap-y-24 sm:grid-cols-2 lg:grid-cols-6">
          {deploymentSteps.map(({ step, title, body }, i) => (
            <li
              key={step}
              className={`relative rounded-card border border-hairline bg-white px-6 pt-14 pb-8 text-center lg:col-span-2 ${
                i === 3 ? "lg:col-start-2" : ""
              }`}
            >
              <span className="absolute -top-[38px] left-1/2 grid size-[76px] -translate-x-1/2 place-items-center rounded-full border-[5px] border-white bg-linear-to-b from-[#6ecc12] to-[#4aa300] text-2xl font-semibold text-white shadow-[0_6px_16px_-6px_rgb(74_163_0/0.6)]">
                {step}
              </span>
              <h3 className="text-[19px] font-medium text-grey-1">{title}</h3>
              <hr className="mt-4 border-hairline" />
              <p className="mt-4 text-[15px] leading-[26px] text-grey-3">
                {body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
