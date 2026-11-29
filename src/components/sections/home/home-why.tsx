import { shell } from "@/lib/content";
import { reasons } from "@/lib/home";
import { SectionHeading } from "@/components/ui/section-heading";

export function HomeWhy() {
  return (
    <section
      id="why-nexgen"
      aria-labelledby="why-heading"
      className="py-14 defer-paint sm:py-20 lg:[--defer-h:640px]"
    >
      <div className={shell}>
        <div className="reveal">
          <SectionHeading
            eyebrow="Why NexGen"
            lead="More Than a"
            highlight="Cleaning Robot"
            headingId="why-heading"
          />
        </div>

        {/* Hairline grid: a 1px gap over a grey ground draws only the inner
            rules, at every column count — six cells always fill the grid. */}
        <ul className="reveal mt-12 grid gap-px bg-grey-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ title, body }) => (
            <li
              key={title}
              className="group bg-white px-4 py-8 text-center sm:px-6 sm:py-12"
            >
              <h3 className="text-[20px] font-medium text-grey-1 transition-colors duration-300 group-hover:text-brand-green sm:text-[21px]">
                {title}
              </h3>
              <p className="mx-auto mt-3 max-w-[340px] text-[15px] leading-[1.6] text-grey-3 sm:text-[16px]">
                {body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
