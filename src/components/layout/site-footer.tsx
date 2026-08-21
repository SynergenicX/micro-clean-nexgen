import Link from "next/link";
import { shell } from "@/lib/content";
import { contactDetails, footerColumns } from "@/lib/sections";
import {
  InstagramIcon,
  TelegramIcon,
  TikTokIcon,
  YouTubeIcon,
} from "@/components/ui/feature-icons";

const socials = [
  { label: "Instagram", href: "#instagram", Icon: InstagramIcon },
  { label: "Telegram", href: "#telegram", Icon: TelegramIcon },
  { label: "TikTok", href: "#tiktok", Icon: TikTokIcon },
  { label: "YouTube", href: "#youtube", Icon: YouTubeIcon },
];

export function SiteFooter() {
  return (
    <footer className="defer-paint lg:[--defer-h:444px] bg-surface-alt pt-14 pb-8">
      <div className={shell}>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
          <div className="max-w-[520px]">
            <p className="text-[26px] font-bold text-brand-primary">
              Micro Clean NexGen
            </p>
            <p className="mt-3 text-[15px] leading-[24px] text-grey-3">
              AI-driven steam robots and commercial cleaning systems for
              smarter, chemical-free and data-connected hygiene operations.
            </p>

            <p className="mt-7 text-[15px] leading-[24px] text-grey-2">
              <span className="font-semibold text-grey-1">
                Corporate Head Office:
              </span>{" "}
              {contactDetails.office}
            </p>

            <dl className="mt-6 space-y-1 text-[15px] leading-[27px] text-grey-2">
              <div className="flex gap-1.5">
                <dt className="font-semibold text-grey-1">Phone:</dt>
                <dd>
                  <a
                    href={`tel:${contactDetails.phone.replace(/[^\d+]/g, "")}`}
                    className="hover:text-brand-primary"
                  >
                    {contactDetails.phone}
                  </a>
                </dd>
              </div>
              <div className="flex gap-1.5">
                <dt className="font-semibold text-grey-1">Fax:</dt>
                <dd>{contactDetails.fax}</dd>
              </div>
              <div className="flex gap-1.5">
                <dt className="font-semibold text-grey-1">Email:</dt>
                <dd>
                  <a
                    href={`mailto:${contactDetails.email}`}
                    className="hover:text-brand-primary"
                  >
                    {contactDetails.email}
                  </a>
                </dd>
              </div>
              <div className="flex gap-1.5">
                <dt className="font-semibold text-grey-1">Website:</dt>
                <dd>
                  <a
                    href={`https://${contactDetails.website}`}
                    className="hover:text-brand-primary"
                  >
                    {contactDetails.website}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 sm:gap-16 lg:gap-24">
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
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <hr className="mt-12 border-grey-5" />

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[15px] text-grey-2">©2026 All rights reserved</p>
          <ul className="flex items-center gap-3">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <Link
                  href={href}
                  aria-label={label}
                  className="grid size-7 place-items-center text-brand-green transition-opacity hover:opacity-70"
                >
                  <Icon className="size-[22px]" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
