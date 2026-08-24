import Image from "next/image";
import { founder } from "@/lib/assets";
import { founderDetails, founderMessage } from "@/lib/about";
import { shell } from "@/lib/content";
import { SectionHeading } from "@/components/ui/section-heading";

function QuoteMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 42 30" fill="currentColor" aria-hidden className={className}>
      <path d="M0 30V16.6C0 11.6 1.2 7.6 3.7 4.6 6.2 1.5 9.9 0 14.8 0v6.6c-2.4 0-4.2.7-5.4 2-1.2 1.4-1.8 3.3-1.8 5.8H16V30H0Zm26 0V16.6c0-5 1.2-9 3.7-12C32.2 1.5 35.9 0 40.8 0v6.6c-2.4 0-4.2.7-5.4 2-1.2 1.4-1.8 3.3-1.8 5.8H42V30H26Z" />
    </svg>
  );
}

export function AboutFounder() {
  return (
    <section
      id="founder"
      aria-labelledby="founder-heading"
      className="relative isolate overflow-hidden bg-brand-deep py-16 lg:py-20"
    >
      <div className="grid-lines absolute inset-0 -z-10" aria-hidden />

      <div className={shell}>
        <SectionHeading
          eyebrow="A message from our founder"
          lead="Building Technology With Purpose"
          tone="dark"
          headingId="founder-heading"
        />

        <div className="mt-11 grid gap-6 lg:grid-cols-[minmax(0,505px)_minmax(0,1fr)] lg:items-start">
          <div>
            <Image
              src={founder}
              alt={`${founderDetails.name}, ${founderDetails.role} of ${founderDetails.company}`}
              placeholder="blur"
              sizes="(max-width: 1023px) 92vw, 505px"
              className="aspect-[505/445] w-full rounded-panel bg-white object-cover object-top"
            />
            <p className="mt-6 text-[26px] font-medium text-white">
              {founderDetails.name}
            </p>
            <p className="mt-1 text-lg text-brand-green">
              {founderDetails.role}
            </p>
            <p className="mt-1.5 text-[15px] text-white/70">
              {founderDetails.company}
            </p>
          </div>

          <figure className="relative rounded-panel bg-brand-deep-sunken px-8 pt-8 pb-16 lg:px-10">
            <QuoteMark className="h-7 w-10 text-brand-green" />
            <blockquote className="mt-5 space-y-5">
              {founderMessage.map((text) => (
                <p key={text} className="text-[15px] leading-[24px] text-white/90">
                  {text}
                </p>
              ))}
            </blockquote>
            <QuoteMark className="absolute right-8 bottom-8 h-7 w-10 rotate-180 text-brand-green lg:right-10" />
          </figure>
        </div>
      </div>
    </section>
  );
}
