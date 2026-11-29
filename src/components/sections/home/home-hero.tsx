import Image from "next/image";
import { homeImages } from "@/lib/assets";
import { shell } from "@/lib/content";
import { heroFeatures } from "@/lib/home";
import { ButtonLink } from "@/components/ui/button";
import { ChevronRightIcon } from "@/components/ui/icons";

/* Particle dots scattered over the dark band, as drawn. Positions are fixed
   so server and client render the same markup. */
const dots = [
  { left: "1.7%", top: "18%", size: 4, delay: "0s" },
  { left: "5.2%", top: "52%", size: 3, delay: "1.2s" },
  { left: "8%", top: "86%", size: 5, delay: "2.4s" },
  { left: "27%", top: "8%", size: 3, delay: "0.6s" },
  { left: "49%", top: "92%", size: 4, delay: "3.1s" },
  { left: "71%", top: "6%", size: 3, delay: "1.8s" },
  { left: "94.3%", top: "14%", size: 5, delay: "0.3s" },
  { left: "98.8%", top: "50%", size: 3, delay: "2.1s" },
  { left: "91%", top: "88%", size: 4, delay: "4s" },
];

export function HomeHero() {
  return (
    <section aria-labelledby="hero-heading">
      <div className="relative isolate overflow-hidden">
        <div
          className={`${shell} pt-12 pb-10 sm:pt-16 lg:flex lg:min-h-[min(610px,calc(100svh-88px-120px))] lg:items-center lg:py-24`}
        >
          <div className="max-w-[640px] xl:max-w-[700px]">
            <p className="reveal text-[13px] font-semibold tracking-[0.18em] text-brand-green uppercase sm:text-[15px] lg:text-[17px]">
              Autonomous hygiene for healthy buildings
            </p>

            <h1
              id="hero-heading"
              className="reveal mt-4 text-[38px] leading-[1.12] font-bold tracking-[-0.02em] text-grey-2 sm:text-[50px] lg:mt-5 lg:text-[50px] xl:text-[56px]"
            >
              Smarter Buildings.
              <span className="mt-1 block text-brand-primary sm:mt-2">
                Healthier Environments
                <span className="text-brand-green">.</span>
              </span>
            </h1>

            <p className="reveal mt-6 max-w-[580px] text-[17px] leading-[1.5] text-grey-2 sm:text-[18px]">
              NexGen Robotics develops autonomous hygiene systems that combine
              intelligent cleaning, steam technology, air-quality management
              and connected building intelligence.
            </p>

            <div className="reveal mt-8 flex flex-wrap gap-3">
              <ButtonLink href="#what-we-do" variant="solidLime">
                Explore Our Solutions
                <ChevronRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </ButtonLink>
              <ButtonLink
                href="/contact"
                variant="outlineLime"
                className="border-2"
              >
                Request a Demo
                <ChevronRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </ButtonLink>
            </div>

            <p className="reveal mt-7 text-[13px] tracking-[0.06em] text-grey-1 sm:text-[14px]">
              Autonomous robotics <span aria-hidden>•</span> Steam hygiene{" "}
              <span aria-hidden>•</span> Air quality <span aria-hidden>•</span>{" "}
              Building intelligence
            </p>
          </div>
        </div>

        {/* One image, two placements: under the copy below lg (so the robots
            are never hidden behind text on a narrow screen), and filling the
            section behind a white wash from lg up. A single <Image> means a
            single preload whichever layout is showing. */}
        <div className="relative aspect-[16/10] w-full sm:aspect-[16/9] lg:absolute lg:inset-0 lg:-z-10 lg:aspect-auto">
          <Image
            src={homeImages.hero}
            alt="Two MCN CleanSteam HEPA robots steam-cleaning the polished floor of a bright office atrium"
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-[72%_50%] lg:object-[70%_50%]"
          />
          <div className="absolute inset-x-0 top-0 h-1/4 bg-linear-to-b from-white to-white/0 lg:hidden" />
          <div className="absolute inset-0 hidden bg-linear-to-r from-white from-30% via-white/80 via-50% to-white/0 to-75% lg:block" />
        </div>
      </div>

      {/* The four-up feature band. */}
      <div className="relative isolate overflow-hidden bg-brand-primary py-10 lg:py-10">
        <div className="grid-lines absolute inset-0 -z-10 opacity-70" aria-hidden />
        <div aria-hidden className="absolute inset-0 -z-10">
          {dots.map((d) => (
            <span
              key={`${d.left}-${d.top}`}
              className="drift absolute rounded-full bg-white/60"
              style={{
                left: d.left,
                top: d.top,
                width: d.size,
                height: d.size,
                animationDelay: d.delay,
              }}
            />
          ))}
        </div>

        <ul className={`${shell} grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6`}>
          {heroFeatures.map(({ title, body, icon }) => (
            <li
              key={title}
              className="reveal group flex flex-col items-center rounded-panel bg-white/[0.07] px-6 pt-5 pb-7 text-center ring-1 ring-white/[0.06] backdrop-blur-[2px] transition-[background-color,transform] duration-300 hover:-translate-y-1 hover:bg-white/[0.11]"
            >
              <span className="grid size-[60px] place-items-center rounded-[12px] bg-brand-lime ring-4 ring-brand-lime/35 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src={icon}
                  alt=""
                  sizes="36px"
                  className="h-9 w-auto"
                />
              </span>
              <h2 className="mt-5 text-[20px] font-medium text-white sm:text-[21px]">
                {title}
              </h2>
              <p className="mt-3 max-w-[260px] text-[15px] leading-[1.6] text-white/85">
                {body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
