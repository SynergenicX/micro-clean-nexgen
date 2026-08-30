import { partnershipTracks } from "@/lib/partnerships";
import { shell } from "@/lib/content";
import { Eyebrow } from "@/components/ui/eyebrow";

export function PartnershipsTracks() {
  return (
    <section
      id="ways-to-partner"
      aria-labelledby="tracks-heading"
      className="py-16 lg:py-20"
    >
      <div className={shell}>
        <div className="text-center">
          <Eyebrow>Ways to partner</Eyebrow>
          <h2
            id="tracks-heading"
            className="mt-6 text-[28px] leading-[1.18] font-bold tracking-[-0.01em] text-grey-1 sm:text-[36px] lg:text-[44px]"
          >
            Collaboration Built Around Real Opportunities
          </h2>
        </div>

        {/* Bright green cap on the top edge fading into a hairline down the
            sides, as drawn. */}
        <ul className="mt-11 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {partnershipTracks.map(({ title, body }) => (
            <li
              key={title}
              className="rounded-card border-t-2 border-t-[#5cc10d] bg-white px-6 pt-7 pb-9 text-center shadow-[0_0_0_1px_rgb(19_57_48/0.05),0_10px_24px_-16px_rgb(92_193_13/0.5)]"
            >
              <h3 className="text-[19px] font-medium text-grey-1">{title}</h3>
              <hr className="mt-3 border-hairline" />
              <p className="mt-4 text-[15px] leading-[24px] text-grey-3">
                {body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
