import { heroParagraphs } from "@/lib/about";
import { ButtonLink } from "@/components/ui/button";
import { HeroPlate } from "@/components/ui/hero-plate";
import { ChevronRightIcon } from "@/components/ui/icons";

export function AboutHero() {
  return (
    <HeroPlate
      eyebrow="About NexGen Robotics"
      title="Building Smarter, Healthier Environments"
      headingId="about-hero-heading"
      actions={
        <ButtonLink href="/what-we-do" variant="solidLime">
          Explore What We Do
          <ChevronRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </ButtonLink>
      }
    >
      {heroParagraphs.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </HeroPlate>
  );
}
