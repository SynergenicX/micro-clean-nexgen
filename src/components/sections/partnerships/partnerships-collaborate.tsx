import { collaborationSteps } from "@/lib/partnerships";
import { shell } from "@/lib/content";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ChevronRightIcon } from "@/components/ui/icons";

export function PartnershipsCollaborate() {
  return (
    <section
      id="how-we-collaborate"
      aria-labelledby="collaborate-heading"
      className="bg-surface-alt py-16 lg:py-20"
    >
      <div className={shell}>
        <div className="text-center">
          <Eyebrow>How we collaborate</Eyebrow>
          <h2
            id="collaborate-heading"
            className="mt-6 text-[28px] leading-[1.18] font-bold tracking-[-0.01em] text-grey-1 sm:text-[36px] lg:text-[44px]"
          >
            From Pilot to Practical Deployment
          </h2>
        </div>

        <ol className="mt-11 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {collaborationSteps.map(({ step, title, body }) => (
            <li
              key={step}
              className="flex flex-col rounded-panel bg-white p-6 shadow-[0_1px_2px_rgb(0_0_0/0.03)]"
            >
              <span className="grid size-11 place-items-center rounded-lg bg-brand-lime text-xl font-semibold text-grey-1">
                {step}
              </span>
              <div className="mt-5 flex-1 rounded-card bg-surface-leaf px-5 py-5">
                <h3 className="text-xl font-medium text-grey-1">{title}</h3>
                <p className="mt-2 text-[15px] leading-[24px] text-grey-2">
                  {body}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex justify-center">
          <ButtonLink href="/#technology" variant="solid">
            Explore Our Technology
            <ChevronRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
