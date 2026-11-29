import Image from "next/image";
import { shell } from "@/lib/content";
import { platformSteps } from "@/lib/what-we-do";
import { Eyebrow } from "@/components/ui/eyebrow";

export function WwdPlatform() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="platform-heading"
      className="py-14 defer-paint sm:py-20 lg:[--defer-h:640px]"
    >
      <div className={shell}>
        <div className="reveal text-center">
          <Eyebrow>How the platform works</Eyebrow>
          <h2
            id="platform-heading"
            className="mt-6 text-[28px] leading-[1.18] font-bold tracking-[-0.01em] text-grey-1 sm:text-[38px] lg:text-[46px]"
          >
            Connected Intelligence Across Building Operations
          </h2>
        </div>

        <ol className="relative mx-auto mt-10 grid max-w-[560px] gap-5 lg:mt-12 lg:max-w-none lg:grid-cols-3 lg:gap-[18px]">
          {/* A live link running behind the three stages (md+). */}
          <svg
            aria-hidden
            viewBox="0 0 100 2"
            preserveAspectRatio="none"
            className="absolute top-[30%] left-[8%] hidden h-1 w-[84%] overflow-visible lg:block"
          >
            <path
              d="M0 1H100"
              stroke="#c9ccd6"
              strokeWidth={2}
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M0 1H100"
              pathLength={100}
              stroke="#58c200"
              strokeWidth={3}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              className="wire-pulse"
            />
          </svg>

          {platformSteps.map(({ title, body, image, alt }) => (
            <li
              key={title}
              className="reveal group relative rounded-panel border border-grey-5 bg-white p-5 shadow-[0_4px_20px_-12px_rgb(19_57_48/0.2)] transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_22px_48px_-26px_rgb(19_57_48/0.4)] sm:p-6"
            >
              <div className="overflow-hidden rounded-card bg-surface-muted">
                <Image
                  src={image}
                  alt={alt}
                  sizes="(max-width: 1023px) 560px, 354px"
                  className="aspect-[354/204] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
              </div>
              <h3 className="mt-6 text-[22px] font-medium text-grey-1 sm:text-[24px]">
                {title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.45] text-grey-2 sm:text-[16px]">
                {body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
