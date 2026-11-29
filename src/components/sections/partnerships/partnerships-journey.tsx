import { shell } from "@/lib/content";
import { growthStages } from "@/lib/partnerships";
import { Eyebrow } from "@/components/ui/eyebrow";

export function PartnershipsJourney() {
  return (
    <section
      id="growth-journey"
      aria-labelledby="journey-heading"
      className="defer-paint bg-surface-alt py-16 sm:py-20 lg:[--defer-h:580px]"
    >
      <div className={shell}>
        <div className="reveal text-center">
          <Eyebrow>Our growth journey</Eyebrow>
          <h2
            id="journey-heading"
            className="mt-6 text-[28px] leading-[1.18] font-bold tracking-[-0.01em] text-grey-2 sm:text-[36px] lg:text-[46px]"
          >
            From Pilots to Platform Scale
          </h2>
          <p className="mx-auto mt-6 max-w-[860px] text-[16px] leading-[1.6] text-grey-2 sm:text-[17px]">
            NexGen’s roadmap moves from government validation towards
            commercial launch, recurring revenue and regional expansion.
          </p>
        </div>

        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {growthStages.map(({ step, title, body }) => (
            <li
              key={step}
              className="reveal group relative rounded-panel bg-white p-6 shadow-[0_1px_2px_rgb(0_0_0/0.03)] transition-shadow duration-300 hover:shadow-[0_18px_40px_-26px_rgb(74_163_0/0.5)]"
            >
              <span className="relative z-10 inline-grid size-11 place-items-center rounded-lg bg-brand-lime text-[22px] font-semibold text-black-2 transition-transform duration-300 group-hover:scale-110">
                {step}
              </span>
              <div className="mt-5 rounded-[20px] bg-surface-leaf px-3 pt-3 pb-6 sm:min-h-[136px]">
                <h3 className="text-[22px] font-medium text-grey-1">{title}</h3>
                <p className="mt-2 text-[15px] leading-[1.45] text-grey-2">
                  {body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
