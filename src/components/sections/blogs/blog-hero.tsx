import { shell } from "@/lib/content";
import { Eyebrow } from "@/components/ui/eyebrow";

export function BlogHero() {
  return (
    <section aria-labelledby="blog-hero-heading" className="pt-10 lg:pt-[80px]">
      <div className={shell}>
        <div className="grid-lines-light rounded-panel bg-surface-panel px-6 py-12 text-center sm:px-12">
          <Eyebrow variant="outlined">Insights &amp; Updates</Eyebrow>

          <h1
            id="blog-hero-heading"
            /* Capped well inside the panel so the line breaks after "for", as
               drawn — at full width it would run on as a single line. */
            className="mx-auto mt-6 max-w-[820px] text-[30px] leading-[1.2] font-bold tracking-[-0.02em] text-grey-1 sm:text-[38px] lg:text-[46px] lg:leading-[57px]"
          >
            Ideas, Technology and Insights for Smarter Cleaning
          </h1>

          <p className="mx-auto mt-5 max-w-[700px] text-[15px] leading-[26px] text-grey-3">
            Explore insights from Micro Clean NexGen on steam-cleaning
            technology, intelligent automation, sustainable operations and the
            future of professional hygiene.
          </p>
        </div>
      </div>
    </section>
  );
}
