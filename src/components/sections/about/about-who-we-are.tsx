import Image from "next/image";
import { productLineup } from "@/lib/assets";
import { whoWeAreParagraphs } from "@/lib/about";
import { shell } from "@/lib/content";
import { Eyebrow } from "@/components/ui/eyebrow";

export function AboutWhoWeAre() {
  return (
    <section
      id="who-we-are"
      aria-labelledby="about-who-heading"
      className="mt-16 bg-brand-lime py-20 lg:mt-20"
    >
      <div className={shell}>
        <div className="overflow-hidden rounded-panel bg-white shadow-[0_2px_10px_rgb(0_0_0/0.06),0_18px_36px_-14px_rgb(19_57_48/0.18)]">
          <div className="relative z-10 px-5 pt-12 text-center sm:px-10 lg:pt-[76px]">
            <Eyebrow>Who we are</Eyebrow>

            <h2
              id="about-who-heading"
              className="mt-6 text-[24px] leading-[1.2] font-bold tracking-[-0.01em] text-grey-1 sm:text-[28px] lg:text-[32px]"
            >
              Clean Technology Built for Real-World Challenges
            </h2>

            {/* Inset panel so the copy stays legible where the photo fades up
                behind it. */}
            <div className="mx-auto mt-8 max-w-[1000px] space-y-5 rounded-card bg-white/85 px-6 py-7 backdrop-blur-sm sm:px-10">
              {whoWeAreParagraphs.map((text) => (
                <p key={text} className="text-[15px] leading-[26px] text-grey-3">
                  {text}
                </p>
              ))}
            </div>
          </div>

          <figure className="relative mt-6 aspect-[1240/430] lg:-mt-10">
            <Image
              src={productLineup}
              alt="The Micro Clean NexGen range: MCN DustSteam tracked robot, MCN MedSteam UV disinfection robot, MCN Ultra steam cleaner and the hydrogen-lithium MicroClean MCN Ultra cart"
              fill
              placeholder="blur"
              sizes="(max-width: 1300px) 100vw, 1240px"
              className="object-cover object-[50%_66%]"
            />
            {/* Fades the photo's top into the card, as on the landing page. */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 hidden h-1/2 bg-linear-to-b from-white/85 to-white/0 lg:block"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
