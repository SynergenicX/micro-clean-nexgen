import Image from "next/image";
import { shell } from "@/lib/content";
import { capabilities } from "@/lib/sections";
import { SectionHeading } from "@/components/ui/section-heading";

export function Capabilities() {
  return (
    <section
      id="why-mcn"
      aria-labelledby="capabilities-heading"
      className="py-16 lg:py-20 defer-paint lg:[--defer-h:780px]"
    >
      <div className={shell}>
        <SectionHeading
          eyebrow="Why MCN"
          lead="Why Organisations"
          highlight="Choose MCN"
          headingId="capabilities-heading"
        />

        {/* Each badge is centred on the card's top edge, so every card carries
            top padding to clear it and the row gap accounts for the overhang. */}
        <ul className="mt-[92px] grid gap-x-8 gap-y-[92px] sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map(({ title, body, icon }) => (
            <li
              key={title}
              className="relative rounded-card border border-hairline bg-white px-6 pt-16 pb-8 text-center"
            >
              {/* 100px badge with the artwork at its natural 82px, which is
                  the ink-to-circle ratio the design uses. */}
              <span className="absolute -top-[50px] left-1/2 grid size-25 -translate-x-1/2 place-items-center rounded-full border border-grey-5 bg-white">
                <Image src={icon} alt="" width={82} height={82} />
              </span>
              <h3 className="text-[19px] font-medium text-grey-1">{title}</h3>
              <hr className="mt-4 border-hairline" />
              <p className="mt-4 text-[15px] leading-[26px] text-grey-3">
                {body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
