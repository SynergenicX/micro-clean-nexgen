import type { ComponentType, ReactNode, SVGProps } from "react";
import { contactHours, responseTime } from "@/lib/contact";
import { contactDetails, shell } from "@/lib/content";

function MailIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" fill="currentColor" aria-hidden {...props}>
      <path d="M6 10h36a4 4 0 0 1 4 4v1.2L24 28.6 2 15.2V14a4 4 0 0 1 4-4Zm-4 9.9 21 12.8a2 2 0 0 0 2 0l21-12.8V34a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V19.9Z" />
    </svg>
  );
}

function HandsetIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" fill="currentColor" aria-hidden {...props}>
      <path d="M13.6 4.4a3 3 0 0 1 3.4 1.7l3.3 7.4a3 3 0 0 1-.7 3.4l-3.7 3.5a26 26 0 0 0 12 12l3.6-3.7a3 3 0 0 1 3.4-.7l7.4 3.3a3 3 0 0 1 1.7 3.4l-1.1 5.1A4.4 4.4 0 0 1 38.6 43C19.5 42.3 5.7 28.5 5 9.4a4.4 4.4 0 0 1 3.5-4.3l5.1-.7Z" />
    </svg>
  );
}

function MapPinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <path
        fill="currentColor"
        stroke="none"
        d="M24 4a12 12 0 0 1 12 12c0 8.5-12 20-12 20S12 24.5 12 16A12 12 0 0 1 24 4Zm0 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Z"
      />
      <path d="M15.5 30H8l-4 14h40l-4-14h-7.5" />
    </svg>
  );
}

type Channel = {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  body: ReactNode;
  note?: string;
};

const [primaryEmail] = contactDetails.emails;

const channels: Channel[] = [
  {
    icon: MailIcon,
    title: "General Inquiries",
    body: (
      <a
        href={`mailto:${primaryEmail}`}
        className="text-accent-blue underline-offset-4 transition-colors hover:underline"
      >
        {primaryEmail}
      </a>
    ),
    note: responseTime,
  },
  {
    icon: HandsetIcon,
    title: "Call Us",
    // The design leaves the number blank; shown as a dash until it is set.
    body: (
      <span
        className="text-accent-blue"
        aria-label="Phone number to be announced"
      >
        —
      </span>
    ),
    note: contactHours,
  },
  {
    icon: MapPinIcon,
    title: "Head Office",
    body: <span className="text-grey-1">{contactDetails.office}</span>,
  },
];

export function ContactChannels() {
  return (
    <section
      aria-labelledby="channels-heading"
      className="relative isolate overflow-hidden bg-brand-primary py-14 defer-paint lg:py-[60px] lg:[--defer-h:218px]"
    >
      <div
        className="absolute inset-0 -z-10 grid-lines opacity-60"
        aria-hidden
      />
      <h2 id="channels-heading" className="sr-only">
        Ways to reach us
      </h2>

      <ul
        className={`${shell} grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6`}
      >
        {channels.map(({ icon: Icon, title, body, note }, i) => (
          <li
            key={title}
            className={`reveal group rounded-panel ${i === 2 ? "sm:col-span-2 lg:col-span-1" : ""} bg-linear-to-r from-white from-60% to-[#f4f6f5] px-6 py-6 text-center shadow-[0_18px_40px_-28px_rgb(0_0_0/0.6)] transition-[translate] duration-300 hover:-translate-y-1`}
          >
            <Icon className="mx-auto size-11 text-brand-lime transition-transform duration-300 group-hover:scale-110" />
            <h3 className="mt-4 text-[22px] font-medium text-grey-1">
              {title}
            </h3>
            <p className="mt-3 text-[15px] leading-[1.55]">{body}</p>
            {note && <p className="mt-3 text-[14px] text-grey-3">{note}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
