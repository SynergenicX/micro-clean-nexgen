import Image from "next/image";
import { shell } from "@/lib/content";
import { steambots } from "@/lib/what-we-do";
import { CheckIcon } from "@/components/ui/check-item";
import { SectionHeading } from "@/components/ui/section-heading";

export function WwdRobots() {
  return (
    <section
      id="solutions"
      aria-labelledby="robots-heading"
      className="relative isolate scroll-mt-20 overflow-hidden bg-brand-deep py-14 defer-paint sm:py-20 lg:[--defer-h:960px]"
    >
      <div className="absolute inset-0 -z-10 grid-lines" aria-hidden />

      <div className={shell}>
        <div className="reveal">
          <SectionHeading
            eyebrow="Our robotic solutions"
            lead="Three Robots. One Hygiene Platform."
            tone="dark"
            headingId="robots-heading"
          >
            <p className="mx-auto mt-6 max-w-[820px] text-[16px] leading-[1.7] text-white/90 sm:text-[17px]">
              Each SteamBot is purpose-built for a specific environment,
              supported by NexGen&apos;s shared intelligence platform.
            </p>
          </SectionHeading>
        </div>

        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {steambots.map(
            ({ code, title, tagline, features, places, image, alt }, i) => (
              <li
                key={title}
                className={`reveal group flex flex-col rounded-panel bg-brand-deep-sunken p-5 ring-1 ring-white/5 transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgb(154_241_81/0.35)] hover:ring-brand-lime/20 sm:p-6 ${
                  i === 2
                    ? "md:col-span-2 md:mx-auto md:w-[calc(50%-0.75rem)] lg:col-span-1 lg:mx-0 lg:w-auto"
                    : ""
                }`}
              >
                <p className="font-mono text-[12px] tracking-[0.06em] text-brand-lime uppercase">
                  {code}
                </p>
                <div className="mt-3 overflow-hidden rounded-card">
                  <Image
                    src={image}
                    alt={alt}
                    sizes="(max-width: 767px) 90vw, (max-width: 1023px) 45vw, 345px"
                    className="aspect-[345/233] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                </div>
                <h3 className="mt-6 text-[20px] font-medium text-white">
                  {title}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.55] text-brand-lime/90 sm:text-[16px]">
                  {tagline}
                </p>
                <hr className="mt-4 border-white/15" />
                <ul className="mt-4 space-y-3">
                  {features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-3 text-[15px] text-white/90 sm:text-[16px]"
                    >
                      <CheckIcon className="size-[17px]" />
                      {f}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-[15px] leading-[1.6] text-white sm:text-[16px]">
                  {places.join(" • ")}
                </p>
              </li>
            ),
          )}
        </ul>
      </div>
    </section>
  );
}
