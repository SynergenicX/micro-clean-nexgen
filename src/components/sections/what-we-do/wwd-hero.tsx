import { heroParagraphs } from "@/lib/what-we-do";
import { ButtonLink } from "@/components/ui/button";
import { HeroPlate } from "@/components/ui/hero-plate";
import { ChevronRightIcon } from "@/components/ui/icons";

export function WwdHero() {
  return (
    <HeroPlate
      eyebrow="What we do"
      title="Autonomous Hygiene for Healthier Buildings"
      headingId="wwd-hero-heading"
      actions={
        <>
          <ButtonLink href="#solutions" variant="solidLime">
            Explore Our Solutions
            <ChevronRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </ButtonLink>
          <ButtonLink
            href="/contact"
            variant="outlineLime"
            className="border-2"
          >
            Request a Demo
            <ChevronRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </ButtonLink>
        </>
      }
    >
      {heroParagraphs.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </HeroPlate>
  );
}
