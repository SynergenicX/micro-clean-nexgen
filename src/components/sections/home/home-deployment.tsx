import { shell } from "@/lib/content";
import { deploymentSteps } from "@/lib/home";
import { Eyebrow } from "@/components/ui/eyebrow";

export function HomeDeployment() {
  return (
    <section
      id="deployment"
      aria-labelledby="deployment-heading"
      className="bg-surface-mint py-14 defer-paint sm:py-20 lg:[--defer-h:760px]"
    >
      <div className={shell}>
        <div className="reveal text-center">
          <Eyebrow>Platform deployment</Eyebrow>
          <h2
            id="deployment-heading"
            className="mt-6 text-[28px] leading-[1.18] font-bold tracking-[-0.01em] text-black-2 sm:text-[36px] lg:text-[44px]"
          >
            From Site Assessment to Live Deployment
          </h2>
        </div>

        {/* Three across, then two centred: the design's 3 + 2 arrangement. */}
        <ol className="mt-20 grid gap-x-8 gap-y-20 sm:grid-cols-2 lg:mt-24 lg:grid-cols-6 lg:gap-y-24">
          {deploymentSteps.map(({ step, title, body }, i) => (
            <li
              key={step}
              className={`reveal group relative rounded-card border border-hairline bg-white px-6 pt-14 pb-8 text-center transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-26px_rgb(74_163_0/0.5)] lg:col-span-2 ${
                i === 3 ? "lg:col-start-2" : ""
              } ${i === 4 ? "sm:col-span-2 sm:mx-auto sm:w-[calc(50%-1rem)] lg:col-span-2 lg:mx-0 lg:w-auto" : ""}`}
            >
              <span className="absolute -top-[38px] left-1/2 grid size-[76px] -translate-x-1/2 place-items-center rounded-full border-[5px] border-white bg-linear-to-b from-[#6ecc12] to-[#4aa300] text-[28px] font-semibold text-white shadow-[0_6px_16px_-6px_rgb(74_163_0/0.6)] ring-1 ring-grey-5 transition-transform duration-300 group-hover:scale-105">
                {step}
              </span>
              <h3 className="text-[19px] font-medium text-grey-1 sm:text-[20px]">
                {title}
              </h3>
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
