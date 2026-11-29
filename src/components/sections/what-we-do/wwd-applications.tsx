import { shell } from "@/lib/content";
import { applications, type ApplicationIcon } from "@/lib/what-we-do";
import { SectionHeading } from "@/components/ui/section-heading";

/* Material Symbols paths (Apache-2.0), inlined so nothing extra loads. */
const iconPaths: Record<ApplicationIcon, string> = {
  office:
    "M17 11V3H7v4H3v14h8v-4h2v4h8V11h-4zM7 19H5v-2h2v2zm0-4H5v-2h2v2zm0-4H5V9h2v2zm4 4H9v-2h2v2zm0-4H9V9h2v2zm0-4H9V5h2v2zm4 8h-2v-2h2v2zm0-4h-2V9h2v2zm0-4h-2V5h2v2zm4 12h-2v-2h2v2zm0-4h-2v-2h2v2z",
  hospital:
    "M19 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-1 11h-4v4h-4v-4H6v-4h4V6h4v4h4v4z",
  mall: "M21.9 8.89 20.85 4.5A1.97 1.97 0 0 0 18.94 3H5.05c-.9 0-1.69.63-1.9 1.52L2.1 8.89c-.24 1.02-.02 2.06.62 2.88.08.11.19.19.28.29V19c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-6.94c.09-.09.2-.18.28-.28.64-.82.87-1.87.62-2.89zM5 19v-6.03c.08.01.15.03.23.03.87 0 1.66-.36 2.24-.95.6.6 1.4.95 2.31.95.87 0 1.65-.36 2.23-.93.59.57 1.39.93 2.29.93.84 0 1.64-.35 2.24-.95.58.59 1.37.95 2.24.95.08 0 .15-.02.23-.03V19H5zm4-1h6v-4H9v4z",
  airport:
    "M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z",
  hotel:
    "M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4z",
  school:
    "M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3 1 9l11 6 9-4.91V17h2V9L12 3z",
  government:
    "M4 10v7h3v-7H4zm6 0v7h3v-7h-3zM2 22h19v-3H2v3zm14-12v7h3v-7h-3zm-4.5-9L2 6v2h19V6l-9.5-5z",
  construction:
    "M19 12h3L12 3 2 12h3v3H3v2h2v3h2v-3h4v3h2v-3h4v3h2v-3h2v-2h-2v-3zM7 15v-4.81l4-3.6V15H7zm6 0V6.59l4 3.6V15h-4z",
};

export function WwdApplications() {
  return (
    <section
      id="applications"
      aria-labelledby="applications-heading"
      className="relative isolate overflow-hidden bg-black-1 py-14 defer-paint sm:py-20 lg:[--defer-h:900px]"
    >
      <div
        className="absolute inset-0 -z-10 grid-lines opacity-80"
        aria-hidden
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(55%_60%_at_50%_0%,rgb(88_194_0/0.16),transparent_70%)]"
      />

      <div className={shell}>
        <div className="reveal">
          <SectionHeading
            eyebrow="Our applications"
            lead="Built for the Places People Depend On"
            tone="dark"
            headingId="applications-heading"
            headingClassName="text-brand-green!"
          />
        </div>

        <p className="reveal mt-8 rounded-card bg-white/[0.12] px-5 py-5 text-center text-[16px] leading-[1.65] text-white sm:px-10 sm:text-[18px]">
          From commercial properties and healthcare facilities to transport
          infrastructure and public buildings, NexGen is developing autonomous
          hygiene solutions for diverse operating environments.
        </p>

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-10 lg:grid-cols-4 lg:gap-[22px]">
          {applications.map(({ title, body, icon }) => (
            <li
              key={title}
              className="reveal group rounded-[20px] border-2 border-white/15 bg-black-1 p-4 transition-[translate,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-brand-lime/50 hover:shadow-[0_0_36px_-10px_rgb(154_241_81/0.4)] sm:rounded-[24px] sm:p-7 lg:min-h-[250px]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden
                className="size-8 text-brand-green transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:scale-110 sm:size-10"
              >
                <path d={iconPaths[icon]} />
              </svg>
              <h3 className="mt-3 text-[17px] leading-[1.3] font-medium text-white sm:mt-4 sm:text-[21px] lg:text-[23px]">
                {title}
              </h3>
              <p className="mt-2 text-[13px] leading-[1.55] text-white/80 sm:mt-3 sm:text-[15px] lg:text-[16px]">
                {body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
