import Link from "next/link";
import { contactChannels } from "@/lib/contact";
import { shell } from "@/lib/content";

export function ContactChannels() {
  return (
    <section
      aria-labelledby="channels-heading"
      className="bg-brand-primary py-16 lg:py-20"
    >
      <h2 id="channels-heading" className="sr-only">
        Ways to reach us
      </h2>

      <div className={`${shell} grid gap-6 md:grid-cols-3`}>
        {contactChannels.map(({ icon: Icon, title, value, href, note }) => (
          <div
            key={title}
            className="rounded-panel bg-white px-6 py-9 text-center"
          >
            <Icon className="mx-auto size-9 text-brand-green" />
            <h3 className="mt-4 text-xl font-bold text-grey-1">{title}</h3>
            {href ? (
              <Link
                href={href}
                className="mt-3 block text-[15px] text-accent-blue hover:underline"
              >
                {value}
              </Link>
            ) : (
              <p className="mt-3 text-[15px] leading-[24px] whitespace-pre-line text-grey-2">
                {value}
              </p>
            )}
            {note && (
              <p className="mt-3 text-[14px] text-grey-3">{note}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
