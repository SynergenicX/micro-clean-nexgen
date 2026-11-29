import Link from "next/link";
import { shell } from "@/lib/content";
import { offerings } from "@/lib/home";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ChevronRightIcon } from "@/components/ui/icons";

export function HomeWhatWeDo() {
  return (
    <section
      id="what-we-do"
      aria-labelledby="offerings-heading"
      className="scroll-mt-20 pb-14 defer-paint sm:pb-20 lg:[--defer-h:560px]"
    >
      <div className={shell}>
        <div className="reveal text-center">
          <Eyebrow>What we do</Eyebrow>
          <h2
            id="offerings-heading"
            className="mt-6 text-[28px] leading-[1.18] font-bold tracking-[-0.01em] text-black-2 sm:text-[36px] lg:text-[44px]"
          >
            Robotics, Services and Building Intelligence
          </h2>
          <p className="mx-auto mt-5 max-w-[900px] text-[16px] leading-[1.6] text-grey-2 sm:text-[17px]">
            NexGen combines autonomous robotics, flexible deployment models and
            connected building intelligence within one hygiene platform.
          </p>
        </div>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {offerings.map(({ title, body, cta, href, banner }, i) => (
            <li
              key={title}
              className={`reveal group flex flex-col rounded-panel border border-[#dbdade] bg-white p-5 transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgb(19_57_48/0.35)] sm:p-6 ${
                i === 2
                  ? "sm:col-span-2 sm:mx-auto sm:w-[calc(50%-0.75rem)] lg:col-span-1 lg:mx-0 lg:w-auto"
                  : ""
              }`}
            >
              <h3
                className={`flex min-h-[98px] items-center justify-center rounded-card px-4 text-center text-[22px] leading-[1.3] font-medium sm:text-[24px] lg:text-[26px] ${banner}`}
              >
                {title}
              </h3>

              <p className="mt-6 flex-1 text-[15px] leading-[24px] text-grey-3 sm:text-[16px]">
                {body}
              </p>

              <Link
                href={href}
                className="group/btn mt-6 flex items-center justify-center gap-2 rounded-btn bg-grey-5/80 px-4 py-3.5 text-[15px] font-semibold text-grey-1 transition-colors hover:bg-brand-primary hover:text-brand-lime"
              >
                {cta}
                <ChevronRightIcon className="size-4 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
