import { shell } from "@/lib/content";
import { challengeSlides } from "@/lib/home";
import { SectionHeading } from "@/components/ui/section-heading";
import { ChallengeCarousel } from "@/components/sections/home/challenge-carousel";

/* No `defer-paint` here: content-visibility would break the sticky pin. */
export function HomeChallenge() {
  return (
    <section
      id="the-challenge"
      aria-labelledby="challenge-heading"
      className="bg-surface-alt pt-14 pb-14 sm:pt-20 lg:pb-20"
    >
      <div className={shell}>
        <SectionHeading
          eyebrow="The challenge"
          lead="Clean Buildings Are"
          highlight="Not Always Healthy Buildings"
          highlightTone="danger"
          headingId="challenge-heading"
        />

        <div className="mt-10 lg:mt-12">
          <ChallengeCarousel slides={challengeSlides} />
        </div>
      </div>
    </section>
  );
}
