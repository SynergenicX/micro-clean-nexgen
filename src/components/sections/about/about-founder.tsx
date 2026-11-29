import Image from "next/image";
import { founderDetails, founderMessage } from "@/lib/about";
import { shell } from "@/lib/content";
import { aboutImages } from "@/lib/images/about";
import { SectionHeading } from "@/components/ui/section-heading";

function QuoteMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 42 30"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M0 30V16.6C0 11.6 1.2 7.6 3.7 4.6 6.2 1.5 9.9 0 14.8 0v6.6c-2.4 0-4.2.7-5.4 2-1.2 1.4-1.8 3.3-1.8 5.8H16V30H0Zm26 0V16.6c0-5 1.2-9 3.7-12C32.2 1.5 35.9 0 40.8 0v6.6c-2.4 0-4.2.7-5.4 2-1.2 1.4-1.8 3.3-1.8 5.8H42V30H26Z" />
    </svg>
  );
}

export function AboutFounder() {
  return (
    <section
      id="founder"
      aria-labelledby="founder-heading"
      className="relative isolate overflow-hidden bg-brand-deep py-14 defer-paint sm:py-20 lg:[--defer-h:760px]"
    >
      <div className="absolute inset-0 -z-10 grid-lines" aria-hidden />

      <div className={shell}>
        <div className="reveal">
          <SectionHeading
            eyebrow="A message from our founder"
            lead="Building the Future of Healthy Buildings"
            tone="dark"
            headingId="founder-heading"
          />
        </div>

        <div className="mt-10 grid gap-6 lg:mt-12 lg:grid-cols-[minmax(0,505px)_minmax(0,1fr)] lg:gap-8">
          <div className="reveal mx-auto w-full max-w-[505px] overflow-hidden rounded-panel bg-white">
            <Image
              src={aboutImages.founder}
              alt={`${founderDetails.name}, ${founderDetails.role} of ${founderDetails.company}`}
              sizes="(max-width: 1023px) 92vw, 505px"
              className="aspect-[505/467] h-full w-full object-cover object-top"
            />
          </div>

          <figure className="reveal relative flex flex-col rounded-panel bg-brand-deep-sunken px-6 pt-7 pb-8 ring-1 ring-white/5 sm:px-8 lg:pt-8">
            <QuoteMark className="h-8 w-11 text-brand-green sm:h-10 sm:w-14" />
            <blockquote className="mt-5 space-y-5">
              {founderMessage.map((text) => (
                <p
                  key={text}
                  className="text-[16px] leading-[1.55] font-medium text-white/95"
                >
                  {text}
                </p>
              ))}
            </blockquote>
            <QuoteMark className="mt-4 ml-auto h-8 w-11 rotate-180 text-brand-green sm:h-10 sm:w-14" />
            <figcaption className="mt-auto pt-4">
              <p className="text-[26px] font-medium text-white sm:text-[30px]">
                {founderDetails.name}
              </p>
              <p className="mt-1 text-[19px] text-brand-green sm:text-[20px]">
                {founderDetails.role}
              </p>
              <p className="mt-2 text-[15px] text-white/85">
                {founderDetails.company}
              </p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
