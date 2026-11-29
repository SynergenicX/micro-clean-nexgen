import Link from "next/link";
import type { ReactNode } from "react";
import type { JobSummary } from "@/lib/careers";
import { shell } from "@/lib/content";
import { ButtonLink } from "@/components/ui/button";
import { CheckIcon } from "@/components/ui/check-item";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ChevronRightIcon, SparkleIcon } from "@/components/ui/icons";
import { ApplyButton } from "@/components/sections/careers/apply-dialog";
import { JobPager } from "@/components/sections/careers/job-pager";

/** Cards per page in the openings list (the design pages them in twos). */
const JOBS_PER_PAGE = 2;

/* Fixed particle positions so server and client render identical markup. */
const dots = [
  ["2%", "12%"],
  ["6%", "28%"],
  ["11%", "65%"],
  ["14%", "38%"],
  ["18%", "82%"],
  ["86%", "9%"],
  ["82%", "36%"],
  ["90%", "50%"],
  ["94%", "26%"],
  ["78%", "70%"],
] as const;

export const applyNowClass =
  "group inline-flex h-12 shrink-0 items-center justify-center gap-2.5 rounded-full bg-brand-primary px-6 text-base font-medium whitespace-nowrap text-brand-lime transition-colors duration-200 hover:bg-[#0d2b24]";

export function ArrowRight({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <path d="M4 12h15m-6-6 6 6-6 6" />
    </svg>
  );
}

/* -- Hero ------------------------------------------------------------------ */

export function CareersHero() {
  return (
    <section
      aria-labelledby="careers-heading"
      className="pt-8 sm:pt-14 lg:pt-20"
    >
      <div className={shell}>
        <div className="relative isolate overflow-hidden rounded-panel bg-linear-to-b from-[#5fd800] via-[#b7ef8a] via-55% to-surface-alt to-80% px-5 pt-12 pb-12 text-center sm:px-12 sm:pt-12 sm:pb-12 lg:rounded-[24px]">
          <div
            aria-hidden
            className="absolute inset-0 -z-10 grid-lines-light opacity-80"
          />
          <div aria-hidden className="absolute inset-0 -z-10">
            {dots.map(([left, top], i) => (
              <span
                key={`${left}-${top}`}
                className="drift absolute size-1 rounded-full bg-white/90"
                style={{ left, top, animationDelay: `${(i % 5) * 0.9}s` }}
              />
            ))}
          </div>

          <span className="reveal inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 shadow-[0_2px_10px_rgb(0_0_0/0.08)]">
            <SparkleIcon className="size-4 text-brand-green" />
            <span className="text-[14px] font-medium tracking-[0.02em] text-brand-primary uppercase sm:text-[16px]">
              Careers at NexGen
            </span>
          </span>

          <h1
            id="careers-heading"
            className="reveal mx-auto mt-6 max-w-[1000px] text-[34px] leading-[1.15] font-bold tracking-[-0.015em] text-grey-1 sm:text-[44px] lg:text-[50px]"
          >
            Build the Future of Intelligent Robotics
          </h1>
          <div className="reveal mx-auto mt-6 max-w-[720px] space-y-4 text-[16px] leading-[1.65] text-grey-2 sm:text-[17px]">
            <p>
              Join NexGen Robotics as we develop autonomous hygiene technologies
              for smarter, healthier and more sustainable buildings.
            </p>
            <p>
              Be part of a team exploring the future of robotics, engineering
              and intelligent systems.
            </p>
          </div>
          <div className="reveal mt-8">
            <ButtonLink href="#open-positions" variant="solidLime">
              Explore Open Positions
              <ChevronRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -- Why NexGen ------------------------------------------------------------ */

const reasons: { title: string; body: string; icon: ReactNode }[] = [
  {
    title: "Work on Innovation",
    body: "Explore robotics, AI and intelligent engineering technologies.",
    icon: (
      <path d="M12 5.5A3 3 0 0 0 7 5a3 3 0 0 0-3.5 4A3.5 3.5 0 0 0 4 15.5 3.5 3.5 0 0 0 9.5 18a3 3 0 0 0 2.5 1.5M12 5.5V19.5M12 5.5a3 3 0 0 1 4 .2M12 12h2.5M8 9.5a2 2 0 0 0 2 2M8 15a2 2 0 0 1 2-1.5M19 3.5l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6.6-1.6ZM17 11.5a3 3 0 0 1 2 5.5 3 3 0 0 1-3 2.5" />
    ),
  },
  {
    title: "Grow Together",
    body: "Collaborate, share ideas and develop your technical skills.",
    icon: (
      <path d="M8.5 9.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM15.5 9.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3 15.5c0-2.5 2.5-4.5 5.5-4.5M21 15.5c0-2.5-2.5-4.5-5.5-4.5M6.5 21c0-3 2.5-5.5 5.5-5.5s5.5 2.5 5.5 5.5" />
    ),
  },
  {
    title: "Create Real Impact",
    body: "Contribute to technologies designed for healthier, more sustainable buildings.",
    icon: (
      <path d="M4 8.5h16v11H4zM9 8.5V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v2.5M4 13h16M9 16.5h5m0 0-2-2m2 2-2 2" />
    ),
  },
];

export function CareersWhy() {
  return (
    <section
      aria-labelledby="careers-why-heading"
      className="py-16 defer-paint sm:py-24 lg:[--defer-h:560px]"
    >
      <div className={shell}>
        <div className="reveal text-center">
          <Eyebrow>Why NexGen</Eyebrow>
          <h2
            id="careers-why-heading"
            className="mt-6 text-[30px] leading-[1.18] font-bold tracking-[-0.01em] text-grey-2 sm:text-[40px] lg:text-[48px]"
          >
            Innovate. Collaborate. Create Impact.
          </h2>
          <p className="mx-auto mt-5 max-w-[820px] text-[16px] leading-[1.6] text-grey-2 sm:text-[18px]">
            We&apos;re bringing together technology and practical innovation to
            solve real-world building challenges.
          </p>
        </div>

        <ul className="mt-10 grid gap-5 md:grid-cols-3 lg:mt-12 lg:gap-7">
          {reasons.map(({ title, body, icon }) => (
            <li
              key={title}
              className="reveal group rounded-[24px] border border-grey-5 bg-white p-6 transition-[translate,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-brand-green/40 hover:shadow-[0_18px_40px_-26px_rgb(74_163_0/0.45)] sm:p-7"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
                className="size-11 text-brand-green transition-transform duration-300 group-hover:scale-110"
              >
                {icon}
              </svg>
              <h3 className="mt-5 text-[22px] font-medium text-black-2 sm:text-[26px]">
                {title}
              </h3>
              <p className="mt-4 text-[15px] leading-[1.6] text-grey-3 sm:text-[16px]">
                {body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* -- Openings -------------------------------------------------------------- */

function JobCard({ job }: { job: JobSummary }) {
  const href = `/careers/${job.slug}`;
  return (
    <article
      aria-labelledby={`job-${job.slug}`}
      className="rounded-[24px] border border-[#d7d7d7] bg-white p-4 transition-shadow duration-300 hover:shadow-[0_24px_50px_-30px_rgb(19_57_48/0.35)] sm:p-8"
    >
      <p className="px-1 font-mono text-[13px] tracking-[0.04em] text-brand-green uppercase sm:text-[14px]">
        {job.category}
      </p>

      <div className="mt-4 flex flex-col gap-5 rounded-2xl bg-surface-muted p-4 sm:flex-row sm:items-center sm:justify-between sm:p-4 sm:pl-4">
        <div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <h3
              id={`job-${job.slug}`}
              className="text-[24px] leading-tight font-medium text-brand-primary sm:text-[28px]"
            >
              <Link
                href={href}
                className="outline-offset-4 hover:underline hover:decoration-brand-green/50 hover:underline-offset-4"
              >
                {job.title}
              </Link>
            </h3>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1 text-[15px] text-brand-green">
              <span aria-hidden className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-brand-green/60 motion-reduce:animate-none" />
                <span className="relative size-2 rounded-full bg-brand-green" />
              </span>
              Open Position
            </span>
          </div>
          <ul className="mt-3 flex flex-wrap gap-2" aria-label="Job type">
            {[job.workplace, job.employmentType].map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-black-2 px-4 py-1 text-[14px] text-black-2"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={href}
            className="inline-flex h-12 items-center rounded-full px-4 text-[15px] font-medium text-brand-primary underline-offset-4 hover:underline"
          >
            View details<span className="sr-only">: {job.title}</span>
          </Link>
          <ApplyButton slug={job.slug} className={applyNowClass}>
            Apply Now<span className="sr-only"> for {job.title}</span>
            <ArrowRight className="size-5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </ApplyButton>
        </div>
      </div>

      <div className="px-1 sm:px-0">
        <p className="mt-5 text-[15px] leading-[1.6] text-grey-3 sm:text-[16px]">
          {job.summary}
        </p>
        <h4 className="mt-6 text-[17px] font-medium text-black-2 sm:text-[18px]">
          Key Focus Areas
        </h4>
        <ul className="mt-3 grid gap-x-10 gap-y-3 md:grid-cols-2 md:gap-y-4">
          {job.focusAreas.map((area) => (
            <li
              key={area}
              className="flex items-start gap-3 text-[15px] text-grey-1 sm:text-[16px]"
            >
              <CheckIcon className="mt-0.5 size-[18px]" />
              {area}
            </li>
          ))}
        </ul>
        <p className="mt-5 text-[15px] leading-[1.6] text-grey-3 sm:text-[16px]">
          Ideal Profile: {job.idealProfile}
        </p>
      </div>
    </article>
  );
}

export function CareersOpenings({ jobs }: { jobs: JobSummary[] }) {
  return (
    <section
      id="open-positions"
      aria-labelledby="openings-heading"
      className="scroll-mt-20 bg-linear-to-b from-[#f0f0f0] via-[#f5f5f5] to-white py-16 sm:py-24"
    >
      <div className={shell}>
        <div className="reveal text-center">
          <h2
            id="openings-heading"
            className="text-[34px] leading-[1.15] font-bold tracking-[-0.01em] text-[#2b7ff0] sm:text-[48px] lg:text-[64px]"
          >
            Explore Open Opportunities
          </h2>
          <p className="mx-auto mt-5 max-w-[920px] text-[16px] leading-[1.6] text-grey-1 sm:text-[18px]">
            Discover opportunities to contribute to NexGen&apos;s next
            generation of robotics and intelligent hygiene technologies.
          </p>
        </div>

        <div className="mt-10 lg:mt-12">
          {jobs.length > 0 ? (
            <JobPager
              perPage={JOBS_PER_PAGE}
              items={jobs.map((job) => (
                <JobCard key={job.slug} job={job} />
              ))}
            />
          ) : (
            <div className="rounded-[24px] border border-dashed border-grey-4 bg-white px-6 py-14 text-center">
              <h3 className="text-[22px] font-medium text-black-2">
                No open positions right now
              </h3>
              <p className="mx-auto mt-3 max-w-[520px] text-[16px] leading-[1.6] text-grey-3">
                We&apos;re always interested in hearing from talented people.
                Send us a general application and we&apos;ll keep you in mind
                for future roles.
              </p>
              <ApplyButton className={`${applyNowClass} mt-7`}>
                Send a General Application
                <ArrowRight />
              </ApplyButton>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* -- Closing call to action ------------------------------------------------ */

export function CareersCta() {
  return (
    <section
      aria-labelledby="careers-cta-heading"
      className="pb-16 defer-paint sm:pb-20 lg:[--defer-h:380px]"
    >
      <div className={shell}>
        <div className="reveal rounded-panel cta-mesh px-6 py-14 text-center shadow-[0_24px_60px_-30px_rgb(64_51_255/0.18)] sm:px-12 lg:rounded-[24px] lg:py-[84px]">
          <p className="font-mono text-[14px] tracking-[0.08em] text-white/90 uppercase sm:text-[16px]">
            Grow with NexGen
          </p>
          <h2
            id="careers-cta-heading"
            className="mt-5 text-[32px] leading-[1.12] font-medium tracking-[-0.02em] text-white sm:text-[44px] lg:text-[60px]"
          >
            Your Next Opportunity Starts Here
          </h2>
          <p className="mx-auto mt-5 max-w-[900px] text-[17px] leading-[1.6] text-white sm:text-[20px] lg:text-[24px]">
            Interested in joining NexGen Robotics? Explore our current
            opportunities and connect with our team.
          </p>
        </div>
      </div>
    </section>
  );
}
