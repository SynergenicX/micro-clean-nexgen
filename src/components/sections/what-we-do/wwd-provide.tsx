import Image from "next/image";
import { shell } from "@/lib/content";
import {
  benefits,
  sustainabilityImage,
  sustainabilityStats,
} from "@/lib/what-we-do";
import { Eyebrow } from "@/components/ui/eyebrow";

export function WwdProvide() {
  return (
    <section
      id="what-we-provide"
      aria-labelledby="provide-heading"
      className="py-14 defer-paint sm:py-20 lg:[--defer-h:1100px]"
    >
      <div className={shell}>
        <div className="reveal text-center">
          <Eyebrow>What we provide</Eyebrow>
          <h2
            id="provide-heading"
            className="mt-6 text-[28px] leading-[1.18] font-bold tracking-[-0.01em] text-grey-1 sm:text-[38px] lg:text-[46px]"
          >
            One Platform. Smarter Building Operations.
          </h2>
          <p className="mx-auto mt-5 max-w-[900px] text-[16px] leading-[1.6] text-grey-2 sm:text-[18px]">
            NexGen combines autonomous robotics, hygiene technologies,
            air-quality management and connected building intelligence to
            support healthier, more efficient facilities.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:mt-12 lg:grid-cols-[minmax(0,1fr)_326px] lg:gap-7">
          <ul className="grid gap-6 sm:grid-cols-2">
            {benefits.map(({ label, stat, title, body, image, alt }) => (
              <li
                key={title}
                className="reveal group rounded-panel border border-hairline bg-white p-4 shadow-[0_1px_2px_rgb(0_0_0/0.03)] transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_-26px_rgb(19_57_48/0.35)] sm:p-6"
              >
                <div className="relative">
                  <div className="overflow-hidden rounded-card">
                    <Image
                      src={image}
                      alt={alt}
                      sizes="(max-width: 639px) 88vw, (max-width: 1023px) 44vw, 382px"
                      className="aspect-[382/180] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                  </div>
                  {/* Tab rising out of the text panel, as on the home page. */}
                  <div className="absolute bottom-0 left-0 h-[42px] w-[62%] translate-y-px rounded-tl-[14px] bg-white [clip-path:polygon(0_0,82%_0,100%_100%,0_100%)]" />
                  <span className="absolute bottom-1.5 left-3.5 font-mono text-[14px] tracking-[0.04em] text-grey-2 uppercase sm:text-[15px]">
                    {label}
                  </span>
                </div>

                <div className="rounded-b-card border border-t-0 border-hairline px-3.5 pt-3 pb-5">
                  <p className="inline-block rounded-full bg-brand-green px-2.5 py-1 text-[15px] font-semibold text-white">
                    {stat}
                  </p>
                  <h3 className="mt-3 text-[19px] font-medium text-grey-1 sm:text-[20px]">
                    {title}
                  </h3>
                  <hr className="mt-3 border-grey-5" />
                  <p className="mt-3 text-[14px] leading-[1.5] text-grey-2 sm:text-[15px]">
                    {body}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          {/* Sustainability: photo fading into the brand green. */}
          <aside
            aria-labelledby="sustainability-heading"
            className="reveal relative isolate mx-auto flex w-full max-w-[460px] flex-col overflow-hidden rounded-[24px] bg-brand-primary lg:max-w-none"
          >
            <div className="relative h-[320px] lg:h-[380px]">
              <Image
                src={sustainabilityImage.src}
                alt={sustainabilityImage.alt}
                fill
                sizes="(max-width: 1023px) 460px, 326px"
                className="object-cover object-[70%_20%]"
              />
              <div className="absolute inset-0 bg-linear-to-b from-transparent from-40% to-brand-primary" />
            </div>

            <div className="relative -mt-14 flex flex-1 flex-col px-6 pb-7">
              <h3
                id="sustainability-heading"
                className="text-[21px] font-medium text-white"
              >
                Sustainability
              </h3>
              <dl className="mt-5 space-y-3">
                {sustainabilityStats.map(({ label, value }) => (
                  <div
                    key={label}
                    className="flex items-center justify-between gap-3 rounded-[6px] bg-white p-1.5 pl-3.5"
                  >
                    <dt className="text-[16px] font-medium text-grey-1">
                      {label}
                    </dt>
                    <dd className="min-w-[104px] rounded-[4px] bg-brand-lime px-3 py-2.5 text-center text-[19px] font-bold text-grey-1 shadow-[inset_0_-3px_0_rgb(88_194_0/0.45)]">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 text-[15px] leading-[1.6] text-white/85">
                Designed to reduce resource consumption and improve the
                environmental performance of facility operations.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
