import Image from "next/image";
import { whoWeAreParagraphs } from "@/lib/about";
import { shell } from "@/lib/content";
import { aboutImages } from "@/lib/images/about";
import { Eyebrow } from "@/components/ui/eyebrow";

export function AboutWhoWeAre() {
  return (
    <section
      id="who-we-are"
      aria-labelledby="about-who-heading"
      className="defer-paint mt-14 bg-brand-lime py-14 sm:py-20 lg:mt-14 lg:[--defer-h:880px]"
    >
      <div className={shell}>
        <div className="reveal text-center">
          <Eyebrow>Who we are</Eyebrow>
          <h2
            id="about-who-heading"
            className="mt-6 text-[28px] leading-[1.18] font-bold tracking-[-0.01em] text-black-2 sm:text-[38px] lg:text-[46px]"
          >
            Clean Technology Built for Healthier Buildings
          </h2>
          <div className="mx-auto mt-6 max-w-[1000px] space-y-4 text-[16px] leading-[1.75] text-black-3 sm:text-[17px]">
            {whoWeAreParagraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>

        <div className="reveal group mt-10 overflow-hidden rounded-panel border-4 border-white bg-white shadow-[0_24px_60px_-32px_rgb(19_57_48/0.55)] sm:mt-12">
          <Image
            src={aboutImages.productRange}
            alt="The NexGen robot range — ClearSteam, IonSteam, MedSteam, SweepBot, CarryBot and OutClean — before a green city skyline"
            placeholder="blur"
            sizes="(max-width: 1304px) 94vw, 1232px"
            className="h-auto w-full transition-transform duration-[1.2s] ease-out group-hover:scale-[1.02]"
          />
        </div>
      </div>
    </section>
  );
}
