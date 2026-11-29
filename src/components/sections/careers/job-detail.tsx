import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Job } from "@/lib/careers";
import { shell } from "@/lib/content";
import { careersImages } from "@/lib/images/careers";
import { ApplyButton } from "@/components/sections/careers/apply-dialog";
import {
  ArrowRight,
  applyNowClass,
} from "@/components/sections/careers/careers-sections";
import { RelativeTime } from "@/components/sections/careers/relative-time";

const applyJobClass =
  "group inline-flex h-12 items-center justify-center gap-2 rounded-btn bg-brand-lime px-10 text-base font-medium whitespace-nowrap text-brand-primary transition-colors duration-200 hover:bg-[#8ae63f] sm:px-[78px]";

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className="size-6 shrink-0 text-brand-green"
    >
      {children}
    </svg>
  );
}

const metaIcons = {
  location: (
    <Icon>
      <path d="M12 21s-6.5-5.8-6.5-11a6.5 6.5 0 0 1 13 0c0 5.2-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.4" />
    </Icon>
  ),
  role: (
    <Icon>
      <rect x="3.5" y="7.5" width="17" height="12" rx="2" />
      <path d="M9 7.5V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v1.5M3.5 12.5h17M10.5 12.5v1.5h3v-1.5" />
    </Icon>
  ),
  type: (
    <Icon>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </Icon>
  ),
  salary: (
    <Icon>
      <path d="M4 7.5h14.5a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18V6a1.5 1.5 0 0 1 1.5-1.5h11" />
      <path d="M20 11.5h-3.5a1.5 1.5 0 0 0 0 3H20" />
    </Icon>
  ),
  arrangement: (
    <Icon>
      <rect x="5" y="5.5" width="14" height="10" rx="1.5" />
      <path d="M3 18.5h18" />
    </Icon>
  ),
};

function Tick() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className="mt-0.5 size-6 shrink-0 text-[#14a38b]"
    >
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

function H2({ children }: { children: ReactNode }) {
  return (
    <h2 className="mt-10 text-[22px] font-medium text-black-1 sm:text-[26px]">
      {children}
    </h2>
  );
}

export function JobDetail({ job }: { job: Job }) {
  const posted = new Date(`${job.postedAt}T00:00:00`).toLocaleDateString(
    "en-GB",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    },
  );

  const meta = [
    job.location && {
      icon: metaIcons.location,
      text: `Location — ${job.location}`,
    },
    job.roleType && { icon: metaIcons.role, text: job.roleType },
    { icon: metaIcons.type, text: job.employmentType.replace("-", " ") },
    job.salary && { icon: metaIcons.salary, text: job.salary },
    job.workArrangement && {
      icon: metaIcons.arrangement,
      text: `Work Arrangement — ${job.workArrangement}`,
    },
  ].filter(Boolean) as { icon: ReactNode; text: string }[];

  return (
    <>
      <section
        aria-labelledby="job-details-heading"
        className="bg-brand-primary"
      >
        <div className={`${shell} relative py-7 sm:py-9 lg:pt-7 lg:pb-14`}>
          <Link
            href="/careers#open-positions"
            className="inline-flex h-10 items-center gap-2.5 rounded-full border border-white px-7 text-[17px] font-medium text-white transition-colors hover:bg-white/10 sm:h-[38px] sm:text-[19px]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
              className="size-5"
            >
              <path d="M20 12H5m6-6-6 6 6 6" />
            </svg>
            Back
          </Link>
          <p
            id="job-details-heading"
            className="mt-6 text-center text-[34px] font-bold text-white sm:text-[44px] lg:mt-6"
          >
            Job Details
          </p>
        </div>
      </section>

      <article aria-labelledby="job-title" className="py-12 sm:py-16 lg:py-20">
        <div className={shell}>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="reveal">
              <span className="inline-block rounded-full bg-[#e3f7ef] px-3 py-1 text-[15px] text-[#14876f] sm:text-[16px]">
                <RelativeTime iso={job.postedAt} absolute={posted} />
              </span>
              <div className="mt-4 flex items-center gap-4 sm:gap-5">
                <Image
                  src={careersImages.logoMark}
                  alt=""
                  sizes="62px"
                  className="h-auto w-12 shrink-0 sm:w-[62px]"
                />
                <div>
                  <p className="text-[14px] font-medium tracking-[0.02em] text-black-2 uppercase sm:text-[16px]">
                    {job.category}
                  </p>
                  <h1
                    id="job-title"
                    className="text-[30px] leading-tight font-bold text-black-1 sm:text-[40px]"
                  >
                    {job.title}
                  </h1>
                </div>
              </div>
            </div>
            <ApplyButton
              slug={job.slug}
              className={`${applyJobClass} reveal self-start`}
            >
              Apply Job<span className="sr-only"> — {job.title}</span>
            </ApplyButton>
          </div>

          <ul
            className="mt-6 flex flex-wrap gap-x-7 gap-y-3"
            aria-label="Role details"
          >
            {meta.map(({ icon, text }) => (
              <li
                key={text}
                className="flex items-center gap-3 text-[16px] text-grey-1 sm:text-[17px]"
              >
                {icon}
                {text}
              </li>
            ))}
          </ul>

          <div className="max-w-[1240px]">
            {(job.aboutHeading || job.about) && (
              <>
                <p className="mt-10 text-[15px] tracking-[0.02em] text-grey-3 uppercase sm:text-[16px]">
                  About the Opportunity
                </p>
                {job.aboutHeading && (
                  <h2 className="mt-5 text-[22px] font-medium text-black-1 sm:text-[26px]">
                    {job.aboutHeading}
                  </h2>
                )}
                <div className="mt-5 space-y-3 text-[16px] leading-[1.6] text-grey-2 sm:text-[17px]">
                  {(job.about ?? [job.summary]).map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </>
            )}

            {job.responsibilities && job.responsibilities.length > 0 && (
              <>
                <H2>Key Responsibilities</H2>
                <ul className="mt-6 space-y-5">
                  {job.responsibilities.map(({ title, text }) => (
                    <li
                      key={title}
                      className="flex gap-3 text-[16px] leading-[1.55] text-grey-2 sm:text-[17px]"
                    >
                      <Tick />
                      <span>
                        <strong className="font-medium text-black-1">
                          {title}:
                        </strong>{" "}
                        {text}
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {job.requirements && job.requirements.length > 0 && (
              <>
                <H2>What We&apos;re Looking For</H2>
                <ul className="mt-6 space-y-2.5 pl-3">
                  {job.requirements.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-[16px] leading-[1.55] text-grey-2 sm:text-[17px]"
                    >
                      <span
                        aria-hidden
                        className="mt-[11px] size-1 shrink-0 rounded-full bg-grey-2"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </>
            )}

            {job.advantages && job.advantages.length > 0 && (
              <>
                <H2>Additional Experience — An Advantage</H2>
                <ul className="mt-6 space-y-5">
                  {job.advantages.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-[16px] text-grey-1 sm:text-[17px]"
                    >
                      <Tick />
                      {item}
                    </li>
                  ))}
                </ul>
              </>
            )}

            {(job.whyJoin || job.employmentTerms) && (
              <section
                aria-labelledby="why-join-heading"
                className="reveal mt-12 rounded-[24px] bg-[#f0fde4] p-6 sm:p-8"
              >
                <h2
                  id="why-join-heading"
                  className="text-[22px] font-medium text-black-1 sm:text-[26px]"
                >
                  Why Join NexGen?
                </h2>
                {job.whyJoin && (
                  <p className="mt-5 text-[16px] leading-[1.6] text-black-2 sm:text-[17px]">
                    {job.whyJoin}
                  </p>
                )}
                {job.employmentTerms && (
                  <p className="mt-6 text-[16px] leading-[1.6] text-grey-2 sm:text-[17px]">
                    <strong className="font-medium text-black-1">
                      Employment terms:
                    </strong>{" "}
                    {job.employmentTerms}
                  </p>
                )}
              </section>
            )}

            <div className="reveal mt-10 flex flex-col items-start justify-between gap-5 rounded-[24px] border border-grey-5 p-6 sm:flex-row sm:items-center sm:p-8">
              <div>
                <p className="text-[20px] font-medium text-black-1">
                  Interested in this role?
                </p>
                <p className="mt-1 text-[15px] text-grey-3 sm:text-[16px]">
                  Applying takes about five minutes — have your CV ready.
                </p>
              </div>
              <ApplyButton slug={job.slug} className={applyNowClass}>
                Apply Now<span className="sr-only"> for {job.title}</span>
                <ArrowRight className="size-5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </ApplyButton>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
