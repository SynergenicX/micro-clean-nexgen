import Image from "next/image";
import { platformLayers } from "@/lib/what-we-do";
import { shell } from "@/lib/content";
import { CheckIcon } from "@/components/ui/check-item";
import { Eyebrow } from "@/components/ui/eyebrow";

export function WwdLayers() {
  return (
    <section
      id="platform"
      aria-labelledby="platform-heading"
      className="py-16 lg:py-20"
    >
      <div className={shell}>
        <div className="text-center">
          <Eyebrow>How the platform works</Eyebrow>
          <h2
            id="platform-heading"
            className="mt-6 text-[28px] leading-[1.18] font-bold tracking-[-0.01em] text-grey-1 sm:text-[36px] lg:text-[44px]"
          >
            Hardware, Software and Data Working Together
          </h2>
        </div>

        <ul className="mt-11 grid gap-6 lg:grid-cols-3">
          {platformLayers.map(
            ({ badge, title, body, listLabel, list, image, alt }) => (
              <li
                key={badge}
                className="flex flex-col rounded-panel border border-hairline bg-white p-6 shadow-[0_1px_2px_rgb(0_0_0/0.03)]"
              >
                <div className="relative">
                  <Image
                    src={image}
                    alt={alt}
                    placeholder="blur"
                    sizes="(max-width: 1023px) 90vw, 356px"
                    className="aspect-[356/320] w-full rounded-card object-cover"
                  />
                  <span className="absolute top-3 left-3 rounded-md bg-brand-lime px-3 py-1.5 text-[15px] font-semibold text-grey-1">
                    {badge}
                  </span>
                </div>

                <h3 className="mt-6 text-[22px] font-medium text-grey-1">
                  {title}
                </h3>
                <p className="mt-3 text-[15px] leading-[24px] text-grey-3">
                  {body}
                </p>

                <div className="mt-5 flex-1 rounded-card bg-surface-leaf px-5 py-5">
                  <p className="text-[15px] font-medium text-brand-green">
                    {listLabel}
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {list.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckIcon className="mt-0.5 size-[17px]" />
                        <span className="text-[15px] leading-[22px] text-grey-2">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ),
          )}
        </ul>
      </div>
    </section>
  );
}
