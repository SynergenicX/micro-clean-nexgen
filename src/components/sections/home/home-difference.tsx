import Image from "next/image";
import { brand } from "@/lib/assets";
import { shell } from "@/lib/content";
import { buildingSystems } from "@/lib/home";
import { Eyebrow } from "@/components/ui/eyebrow";

/*
 * Wiring from the four system cards into the hub, drawn in a 1240×300 box
 * whose x-axis matches the 1240px content column: card centres sit at
 * 144 / 461 / 779 / 1096 and the hub centre at (620, 203). The SVG stretches
 * horizontally with the column (`preserveAspectRatio="none"` +
 * `non-scaling-stroke` keeps the line weight constant), and every path ends
 * at the hub centre, so the hub — drawn on top — always covers the ends.
 */
const wires = [
  "M144 0V84q0 16 16 16H384q16 0 16 16V187q0 16 16 16H620",
  "M461 0V22q0 16 16 16H604q16 0 16 16V203",
  "M779 0V22q0 16-16 16H636q-16 0-16 16V203",
  "M1096 0V84q0 16-16 16H856q-16 0-16 16V187q0 16-16 16H620",
];

/* Staggered so the pulses arrive at the hub one after another. */
const pulseDelays = ["0s", "0.8s", "1.6s", "2.4s"];

/* The trailing non-breaking spaces become the gap between "BUILDINGS" and
   "AUTONOMOUS" once textLength spreads the phrase round the full circle
   (SVG would collapse ordinary trailing spaces). */
const RING_TEXT = "AUTONOMOUS HYGIENE FOR HEALTHY BUILDINGS   ";

/** `ringId` must be unique per instance: the hub renders once per layout. */
function Hub({
  ringId,
  className = "",
}: {
  ringId: string;
  className?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <span
        aria-hidden
        className="halo absolute inset-0 rounded-full bg-brand-green/20"
      />
      <div className="relative grid size-full place-items-center rounded-full bg-white shadow-[0_10px_40px_-8px_rgb(88_194_0/0.35)] ring-1 ring-[#e3f7de]">
        {/* Lettered ring, set on a circle path and slowly turning. */}
        <svg
          viewBox="0 0 200 200"
          aria-hidden
          className="spin-slow absolute inset-0 size-full"
        >
          <defs>
            <path
              id={ringId}
              d="M100 100m-80 0a80 80 0 1 1 160 0a80 80 0 1 1-160 0"
            />
          </defs>
          <circle cx="100" cy="100" r="92" fill="#f1fdee" />
          {/* textLength stretches the phrase to the exact circumference
              (2π × 80), so the ring closes with no gap at any font metric. */}
          <text
            fill="#2f7a00"
            fontSize="12"
            fontWeight="600"
            textLength="500"
            lengthAdjust="spacing"
          >
            <textPath href={`#${ringId}`}>{RING_TEXT}</textPath>
          </text>
        </svg>
        <div className="relative grid size-[66%] place-items-center rounded-full bg-[#dcf9d6] shadow-[inset_0_2px_10px_rgb(88_194_0/0.15)]">
          <Image
            src={brand.stacked}
            alt="NexGen Robotics"
            sizes="120px"
            className="h-auto w-[66%]"
          />
        </div>
      </div>
    </div>
  );
}

export function HomeDifference() {
  return (
    <section
      id="nexgen-difference"
      aria-labelledby="difference-heading"
      className="overflow-hidden py-14 defer-paint sm:py-20 lg:[--defer-h:780px]"
    >
      <div className={shell}>
        <div className="text-center">
          <Eyebrow>The NexGen Difference</Eyebrow>
        </div>

        <div className="reveal mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-center lg:gap-10">
          <h2
            id="difference-heading"
            className="text-[30px] leading-[1.2] font-bold tracking-[-0.01em] text-black-2 sm:text-[38px] lg:text-[44px]"
          >
            <span className="inline-block rounded-lg bg-surface-muted px-3 leading-[1.3] text-brand-green lg:px-5">
              Four Building Systems.
            </span>
            <span className="mt-2 block lg:mt-3">One Connected Platform.</span>
          </h2>
          <span
            aria-hidden
            className="hidden h-[140px] w-[3px] rounded-full bg-grey-5 lg:block"
          />
          <div className="space-y-4 text-[17px] leading-[1.6] text-grey-2 sm:text-[18px]">
            <p>
              Most buildings manage cleaning, sterilization, air quality and
              sustainability through separate products and service providers.
            </p>
            <p>
              NexGen brings these capabilities together through one autonomous
              hygiene platform.
            </p>
          </div>
        </div>

        {/* Diagram */}
        <div className="relative mt-12 lg:mt-14">
          <ul className="relative z-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4 lg:gap-[29px]">
            {buildingSystems.map(({ title, icon }) => (
              <li
                key={title}
                className="reveal group relative flex flex-col items-center justify-center gap-4 rounded-panel bg-[#effff2] px-4 py-7 text-center ring-1 ring-[#dff7e3] transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_-16px_rgb(88_194_0/0.45)] sm:py-9 lg:h-[170px]"
              >
                <Image
                  src={icon}
                  alt=""
                  sizes="64px"
                  className="h-14 w-auto transition-transform duration-500 group-hover:scale-110 sm:h-16"
                />
                <h3 className="text-[19px] font-semibold text-brand-green sm:text-[22px]">
                  {title}
                </h3>
                {/* The connector stub each wire leaves from. */}
                <span
                  aria-hidden
                  className="absolute -bottom-[3px] left-1/2 hidden h-[3px] w-12 -translate-x-1/2 rounded-full bg-brand-lime/70 lg:block"
                />
              </li>
            ))}
          </ul>

          {/* Desktop wiring + hub. */}
          <div className="relative hidden h-[340px] lg:block">
            <svg
              viewBox="0 0 1240 300"
              preserveAspectRatio="none"
              aria-hidden
              className="absolute inset-x-0 top-0 h-[300px] w-full overflow-visible"
            >
              {wires.map((d) => (
                <path
                  key={d}
                  d={d}
                  fill="none"
                  stroke="#c9ccd6"
                  strokeWidth={2.5}
                  vectorEffect="non-scaling-stroke"
                />
              ))}
              {wires.map((d, i) => (
                <path
                  key={`pulse-${d}`}
                  d={d}
                  pathLength={100}
                  fill="none"
                  stroke="#58c200"
                  strokeWidth={3.5}
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  className="wire-pulse"
                  style={{
                    animationDelay: pulseDelays[i],
                    filter: "drop-shadow(0 0 4px rgb(154 241 81 / 0.9))",
                  }}
                />
              ))}
            </svg>
            <Hub
              ringId="hub-ring-lg"
              className="absolute top-[203px] left-1/2 size-[274px] -translate-x-1/2 -translate-y-1/2"
            />
          </div>

          {/* Mobile / tablet: one live line down into the hub. */}
          <div className="flex flex-col items-center lg:hidden">
            <svg
              viewBox="0 0 4 64"
              aria-hidden
              className="h-16 w-1 overflow-visible"
            >
              <path d="M2 0V64" stroke="#c9ccd6" strokeWidth={2.5} />
              <path
                d="M2 0V64"
                pathLength={100}
                stroke="#58c200"
                strokeWidth={3.5}
                strokeLinecap="round"
                className="wire-pulse"
              />
            </svg>
            <Hub
              ringId="hub-ring-sm"
              className="size-[230px] sm:size-[260px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
