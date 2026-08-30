import Image from "next/image";
import { partnerLogos, workingTogether } from "@/lib/assets";
import { workingTogetherParagraphs } from "@/lib/partnerships";
import { shell } from "@/lib/content";
import { Eyebrow } from "@/components/ui/eyebrow";

export function PartnershipsWorkingTogether() {
  return (
    <section
      id="working-together"
      aria-labelledby="working-together-heading"
      className="py-16 lg:py-20"
    >
      <div className={shell}>
        <div className="text-center">
          <Eyebrow>Working together</Eyebrow>
          <h2
            id="working-together-heading"
            className="mt-6 text-[28px] leading-[1.18] font-bold tracking-[-0.01em] text-grey-1 sm:text-[36px] lg:text-[44px]"
          >
            From Innovation to Real-World Impact
          </h2>
        </div>

        <div className="mt-10 grid overflow-hidden rounded-panel border border-hairline bg-white shadow-[0_2px_10px_rgb(0_0_0/0.045)] lg:grid-cols-[575px_minmax(0,1fr)]">
          <Image
            src={workingTogether}
            alt="Four colleagues reviewing plans over a holographic model of a green city"
            placeholder="blur"
            sizes="(max-width: 1023px) 100vw, 575px"
            className="aspect-[575/296] w-full object-cover"
          />
          <div className="space-y-4 px-8 py-8 lg:px-10">
            {workingTogetherParagraphs.map((text) => (
              <p key={text} className="text-[15px] leading-[24px] text-grey-2">
                {text}
              </p>
            ))}
          </div>
        </div>

        {/* Every partner mark on its own plate, centred and wrapping as drawn. */}
        <ul className="mt-8 flex flex-wrap justify-center gap-4">
          {partnerLogos.map(({ src, alt }) => (
            <li
              key={alt}
              className="grid h-[100px] place-items-center rounded-card border border-hairline bg-white px-7"
            >
              <Image src={src} alt={alt} height={48} className="h-12 w-auto" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
