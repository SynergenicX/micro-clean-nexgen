import { shell } from "@/lib/content";
import { opportunities } from "@/lib/partnerships";
import { Eyebrow } from "@/components/ui/eyebrow";

export function PartnershipsOpportunities() {
  return (
    <section
      id="opportunities"
      aria-labelledby="opportunities-heading"
      className="defer-paint scroll-mt-20 py-16 sm:py-20 lg:[--defer-h:620px]"
    >
      <div className={shell}>
        <div className="reveal text-center">
          <Eyebrow>Partnership opportunities</Eyebrow>
          <h2
            id="opportunities-heading"
            className="mt-6 text-[28px] leading-[1.18] font-bold tracking-[-0.01em] text-grey-2 sm:text-[36px] lg:text-[46px]"
          >
            Growing Through Strategic Partnerships
          </h2>
          <p className="mx-auto mt-6 max-w-[920px] text-[16px] leading-[1.6] text-grey-2 sm:text-[17px]">
            NexGen collaborates with customers, distributors, technology
            partners and investors to accelerate the adoption of autonomous
            healthy-building solutions worldwide.
          </p>
        </div>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {opportunities.map(({ title, body }) => (
            <li
              key={title}
              /* The thick green crown is the card's own top border; the
                 radius curves it with the card exactly as drawn. */
              className="reveal group rounded-[28px] border border-t-[6px] border-grey-5 border-t-brand-green bg-white px-6 pt-8 pb-10 text-center shadow-[0_10px_30px_-18px_rgb(88_194_0/0.45)] transition-[translate,box-shadow,border-color] duration-300 hover:-translate-y-1.5 hover:border-t-brand-lime hover:shadow-[0_22px_44px_-20px_rgb(88_194_0/0.55)]"
            >
              <h3 className="text-[20px] font-medium text-grey-1">{title}</h3>
              <hr className="mx-auto mt-4 w-full border-grey-5 transition-[width] duration-500 group-hover:w-1/2 group-hover:border-brand-green/60" />
              <p className="mt-4 text-[16px] leading-[1.55] text-grey-3">
                {body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
