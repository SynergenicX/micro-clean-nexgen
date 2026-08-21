import { pillars, shell } from "@/lib/content";

export function Pillars() {
  return (
    <section
      id="what-we-do"
      aria-labelledby="pillars-heading"
      className="relative isolate overflow-hidden bg-brand-primary"
    >
      {/* Blueprint grid + two soft glows, all painted in CSS — no extra requests. */}
      <div className="grid-lines absolute inset-0 -z-10" aria-hidden />
      <div
        aria-hidden
        className="absolute -top-24 left-1/4 -z-10 size-[420px] rounded-full bg-brand-lime/[0.06] blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-32 right-10 -z-10 size-[360px] rounded-full bg-info/[0.05] blur-3xl"
      />

      <div className={`${shell} py-10 lg:py-11`}>
        {/* Unstyled in the design, but the level has to exist: without it the
            card titles below jump straight from h1 to h3. */}
        <h2 id="pillars-heading" className="sr-only">
          Why Micro Clean NexGen
        </h2>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ title, body, icon: Icon }) => (
            <li
              key={title}
              className="rounded-card border border-white/10 bg-white/8 px-5 pt-6 pb-6 text-center"
            >
              <span className="inline-grid size-[51px] place-items-center rounded-tile bg-brand-lime ring-4 ring-brand-lime/20">
                <Icon className="size-7 text-brand-primary" />
              </span>
              <h3 className="mt-5 text-[19px] font-semibold text-white">{title}</h3>
              <p className="mt-3 text-[15px] leading-[26px] text-white/75">
                {body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
