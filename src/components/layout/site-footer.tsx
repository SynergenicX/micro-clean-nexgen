import type { SVGProps } from "react";
import Image from "next/image";
import Link from "next/link";
import { brand } from "@/lib/assets";
import { contactDetails, footerColumns, shell } from "@/lib/content";
import { CookieSettingsButton } from "@/components/consent/cookie-settings-button";

function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...props}>
      <rect width="24" height="24" rx="3" fill="#0a66c2" />
      <path
        fill="#fff"
        d="M7.1 9.4H4.6v9.4h2.5V9.4ZM5.9 5.2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm13.5 8.2c0-2.6-1.4-4.2-3.7-4.2-1.2 0-2 .6-2.4 1.3V9.4H11v9.4h2.4v-5c0-1.3.6-2.2 1.7-2.2s1.6.8 1.6 2.2v5h2.6v-5.4Z"
      />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-surface-alt pt-14 pb-8 defer-paint lg:[--defer-h:420px]">
      <div className={shell}>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
          <div className="max-w-[520px]">
            <Link
              href="/"
              aria-label="NexGen Robotics — home"
              className="inline-block"
            >
              <Image
                src={brand.lockup}
                alt=""
                sizes="222px"
                className="h-auto w-[200px] sm:w-[222px]"
              />
            </Link>
            <p className="mt-4 text-[15px] leading-[24px] text-grey-2">
              Autonomous hygiene infrastructure for healthier, smarter
              buildings.
            </p>

            <p className="mt-7 text-[15px] leading-[24px] text-grey-2">
              <span className="font-semibold text-grey-1">
                Corporate Head Office:
              </span>{" "}
              {contactDetails.office}
            </p>

            <dl className="mt-6 space-y-1 text-[15px] leading-[27px] text-grey-2">
              {contactDetails.emails.map((email, i) => (
                <div key={email} className="flex flex-wrap gap-x-1.5">
                  <dt className="font-semibold text-grey-1">
                    {i === 0 ? "Email:" : `Email ${i + 1}:`}
                  </dt>
                  <dd>
                    <a
                      href={`mailto:${email}`}
                      className="break-all transition-colors hover:text-brand-primary"
                    >
                      {email}
                    </a>
                  </dd>
                </div>
              ))}
              <div className="flex flex-wrap gap-x-1.5">
                <dt className="font-semibold text-grey-1">Website:</dt>
                <dd>
                  <a
                    href={`https://${contactDetails.website}`}
                    className="transition-colors hover:text-brand-primary"
                  >
                    {contactDetails.website}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 sm:gap-16 lg:gap-20">
            {footerColumns.map(({ heading, links }) => (
              <nav key={heading} aria-label={heading}>
                <h2 className="text-lg font-bold text-black-2">{heading}</h2>
                <ul className="mt-5 space-y-[15px]">
                  {links.map(({ label, href }) => (
                    <li key={label}>
                      <Link
                        href={href}
                        className="text-[15px] text-grey-3 transition-colors hover:text-brand-primary"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                  {heading === "Legal" && (
                    <li>
                      <CookieSettingsButton className="text-left text-[15px] text-grey-3 transition-colors hover:text-brand-primary" />
                    </li>
                  )}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <hr className="mt-12 border-grey-4/70" />

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[15px] text-brand-primary">
            © 2026 NexGen Robotics. All rights reserved.
          </p>
          <Link
            href={contactDetails.linkedin}
            aria-label="NexGen Robotics on LinkedIn"
            className="transition-opacity hover:opacity-75"
          >
            <LinkedInIcon className="size-[26px]" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
