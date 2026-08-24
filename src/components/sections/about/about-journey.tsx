import Image from "next/image";
import { journeyCollage, journeyParagraphs } from "@/lib/about";
import { shell } from "@/lib/content";
import { Eyebrow } from "@/components/ui/eyebrow";

export function AboutJourney() {
  return (
    <section
      id="our-journey"
      aria-labelledby="journey-heading"
      className="pb-16 lg:pb-20"
    >
      <div className={shell}>
        <div className="text-center">
          <Eyebrow>Our journey</Eyebrow>
          <h2
            id="journey-heading"
            className="mt-6 text-[28px] leading-[1.18] font-bold tracking-[-0.01em] text-grey-1 sm:text-[36px] lg:text-[44px]"
          >
            From Innovation to Real-World Deployment
          </h2>
        </div>

        <div className="mt-11 grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
          {/* Three overlapping plates, matching the placeholder arrangement:
              one behind, one lifted top-left, one lifted bottom-right. */}
          <div className="relative mx-auto w-full max-w-[560px] pt-6 pb-10 pl-4 sm:pt-8 sm:pb-12 sm:pl-10">
            <div className="ml-auto w-[74%] overflow-hidden rounded-panel bg-white p-2 shadow-[0_18px_40px_-22px_rgb(19_57_48/0.28)]">
              <Image
                src={journeyCollage.back.src}
                alt={journeyCollage.back.alt}
                placeholder="blur"
                sizes="(max-width: 1023px) 60vw, 396px"
                className="aspect-[396/318] w-full rounded-[12px] object-cover"
              />
            </div>

            <div className="absolute top-8 left-0 w-[38%] overflow-hidden rounded-panel bg-white p-2 shadow-[0_18px_40px_-20px_rgb(19_57_48/0.3)]">
              <Image
                src={journeyCollage.front.src}
                alt={journeyCollage.front.alt}
                placeholder="blur"
                sizes="(max-width: 1023px) 32vw, 178px"
                className="aspect-square w-full rounded-[10px] object-cover"
              />
            </div>

            <div className="absolute right-0 bottom-4 w-[36%] overflow-hidden rounded-panel bg-white p-2 shadow-[0_18px_40px_-20px_rgb(19_57_48/0.3)]">
              <Image
                src={journeyCollage.inset.src}
                alt={journeyCollage.inset.alt}
                placeholder="blur"
                sizes="(max-width: 1023px) 30vw, 170px"
                className="aspect-square w-full rounded-[10px] object-cover"
              />
            </div>
          </div>

          <div className="space-y-4 rounded-panel border border-[#d8fbd3] bg-white px-8 py-8 lg:px-10">
            {journeyParagraphs.map((text) => (
              <p key={text} className="text-[15px] leading-[24px] text-grey-3">
                {text}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
