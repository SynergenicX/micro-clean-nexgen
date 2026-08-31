import Image from "next/image";
import {
  aiEdge,
  carbonIqPanel,
  dataFlow,
  steamTechnology,
  treatmentTechnologies,
} from "@/lib/what-we-do";
import { shell } from "@/lib/content";
import { CheckIcon } from "@/components/ui/check-item";
import { Eyebrow } from "@/components/ui/eyebrow";

const card =
  "rounded-panel border border-hairline bg-white p-6 shadow-[0_1px_2px_rgb(0_0_0/0.03)] sm:p-7";
const panel = "rounded-card bg-surface-leaf px-5 py-5";

function TickList({ label, items }: { label: string; items: string[] }) {
  return (
    <div className={panel}>
      <p className="text-[15px] text-grey-2">{label}</p>
      <ul className="mt-3 space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <CheckIcon className="mt-0.5 size-[17px]" />
            <span className="text-[15px] leading-[22px] text-grey-2">
              {item}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function WwdTechnology() {
  return (
    <section
      id="technology"
      aria-labelledby="technology-heading"
      className="bg-surface-alt py-16 lg:py-20"
    >
      <div className={shell}>
        <div className="text-center">
          <Eyebrow>Our technology</Eyebrow>
          <h2
            id="technology-heading"
            className="mt-6 text-[28px] leading-[1.18] font-bold tracking-[-0.01em] text-grey-1 sm:text-[36px] lg:text-[44px]"
          >
            Technology That Cleans Smarter
          </h2>
          <p className="mx-auto mt-5 max-w-[900px] text-[15px] leading-[26px] text-grey-3">
            Our products and professional services are supported by an
            integrated technology platform combining steam-cleaning hardware,
            intelligent processing and connected data.
          </p>
        </div>

        {/* Two independent columns rather than one grid: the cards are
            different heights and should pack, not align row by row. The
            columns still stretch to a shared height, and the last card in each
            takes up the slack so both finish on the same line, as designed. */}
        <div className="mt-11 grid gap-6 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <div className={card}>
              <Image
                src={steamTechnology.image}
                alt={steamTechnology.alt}
                placeholder="blur"
                sizes="(max-width: 1023px) 90vw, 566px"
                className="aspect-[566/290] w-full rounded-card object-cover"
              />
              <h3 className="mt-6 text-[22px] font-medium text-grey-1">
                {steamTechnology.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[24px] text-grey-2">
                {steamTechnology.body}
              </p>
              <div className="mt-5">
                <TickList
                  label={steamTechnology.listLabel}
                  items={steamTechnology.list}
                />
              </div>
              <p className="mt-5 text-[15px] leading-[24px] text-grey-3">
                {steamTechnology.note}
              </p>
            </div>

            <div className={card}>
              <h3 className="text-[22px] font-medium text-grey-1">
                {aiEdge.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[24px] text-grey-2">
                {aiEdge.body}
              </p>
              <div className="mt-5">
                <TickList label={aiEdge.listLabel} items={aiEdge.list} />
              </div>
            </div>

            <div className={`${card} lg:flex-1`}>
              <h3 className="text-[22px] font-medium text-grey-1">
                {dataFlow.title}
              </h3>
              {/* Left aligned and sized to hold the chain on one line once the
                  column is wide enough; it still wraps on narrow screens. */}
              <p
                className={`mt-5 rounded-card bg-surface-leaf px-4 py-5 text-[15px] leading-[28px] text-grey-1 xl:text-base xl:whitespace-nowrap`}
              >
                {dataFlow.steps.join(" → ")}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className={card}>
              <h3 className="text-[22px] font-medium text-grey-1">
                {treatmentTechnologies.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[24px] text-grey-2">
                {treatmentTechnologies.body}
              </p>
              <ul className="mt-5 space-y-4">
                {treatmentTechnologies.items.map(({ label, body }) => (
                  <li key={label} className="rounded-card bg-surface-muted px-5 py-4">
                    <p className="text-[15px] font-medium text-grey-1">
                      {label}
                    </p>
                    <p className="mt-2 flex items-start gap-2.5">
                      <svg
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden
                        className="mt-0.5 size-[17px] shrink-0 text-accent-blue"
                      >
                        <path d="M10 .8a9.2 9.2 0 1 0 0 18.4A9.2 9.2 0 0 0 10 .8Zm.7 12.9a1 1 0 0 1-1.4-1.4l1.6-1.6H6a1 1 0 1 1 0-2h4.9L9.3 7.1a1 1 0 0 1 1.4-1.4l3.3 3.3a1 1 0 0 1 0 1.4l-3.3 3.3Z" />
                      </svg>
                      <span className="text-[15px] leading-[22px] text-grey-2">
                        {body}
                      </span>
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`${card} lg:flex-1`}>
              <Image
                src={carbonIqPanel.image}
                alt={carbonIqPanel.alt}
                placeholder="blur"
                sizes="(max-width: 1023px) 90vw, 566px"
                className="aspect-[566/250] w-full rounded-card bg-white object-contain"
              />
              <h3 className="mt-6 text-[22px] font-medium text-grey-1">
                {carbonIqPanel.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[24px] text-grey-2">
                {carbonIqPanel.body}
              </p>
              <div className="mt-5">
                <TickList
                  label={carbonIqPanel.listLabel}
                  items={carbonIqPanel.list}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
