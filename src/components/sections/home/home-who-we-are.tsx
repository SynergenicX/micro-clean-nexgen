import Image from "next/image";
import { homeImages } from "@/lib/assets";
import { shell } from "@/lib/content";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { ChevronRightIcon, PlayIcon } from "@/components/ui/icons";

/**
 * Set this to the company film once it is hosted. Until then the "Watch
 * video" button is left out rather than pointing at nothing.
 */
const videoUrl: string | null = null;

export function HomeWhoWeAre() {
  return (
    <section
      id="who-we-are"
      aria-labelledby="who-heading"
      className="py-14 defer-paint sm:py-20 lg:[--defer-h:830px]"
    >
      <div className={shell}>
        <div className="reveal overflow-hidden rounded-panel bg-white shadow-[0_2px_24px_-6px_rgb(19_57_48/0.14)] ring-1 ring-hairline">
          <div className="px-5 pt-12 text-center sm:px-10 lg:px-28 lg:pt-14">
            <SectionHeading
              eyebrow="Who we are"
              lead="Robotics Built for"
              highlight="Healthier Buildings"
              headingId="who-heading"
            />

            <div className="mx-auto mt-6 max-w-[1000px] space-y-4 text-[16px] leading-[1.75] text-grey-2 sm:text-[17px]">
              <p>
                NexGen Robotics is a robotics and building-technology company
                developing autonomous hygiene systems for commercial and
                institutional environments.
              </p>
              <p>
                We combine robotics, steam technology, air-quality management
                and intelligent data to help organisations improve building
                health, operational efficiency and sustainability.
              </p>
              <p>
                Our platform is designed for environments where cleaning,
                hygiene, air quality and facility performance need to work
                together rather than as separate systems.
              </p>
            </div>

            <div className="relative z-10 mt-8 flex flex-wrap justify-center gap-3">
              <ButtonLink href="/about">
                Discover NexGen Robotics
                <ChevronRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </ButtonLink>
              {videoUrl && (
                <ButtonLink
                  href={videoUrl}
                  variant="outline"
                  className="border-grey-4 px-7"
                >
                  <PlayIcon className="size-4" />
                  Watch video
                </ButtonLink>
              )}
            </div>
          </div>

          {/* The lineup photo has a white sky, so it is pulled up under the
              buttons and faded in from white to sit inside the card. */}
          <div className="relative -mt-4 sm:-mt-10 lg:-mt-20">
            <Image
              src={homeImages.robotLineup}
              alt="The NexGen robot range — ClearSteam, IonSteam, MedSteam, SweepBot, CarryBot and OutClean — in front of a green city skyline"
              placeholder="blur"
              sizes="(max-width: 1304px) 96vw, 1240px"
              className="h-auto w-full"
            />
            <div className="absolute inset-x-0 top-0 h-1/3 bg-linear-to-b from-white to-white/0" />
          </div>
        </div>
      </div>
    </section>
  );
}
