import { ClosingCta } from "@/components/ui/closing-cta";

export function AboutCta() {
  return (
    <ClosingCta
      mesh="cta-mesh-teal"
      headingId="about-cta-heading"
      title="Building a Smarter, Healthier Future"
      primary={{ label: "Explore Our Solutions", href: "/what-we-do" }}
      secondary={{ label: "Contact Us", href: "/contact" }}
    >
      Discover how NexGen Robotics brings together autonomous cleaning,
      advanced steam technology, indoor air quality and connected intelligence
      to support healthier, more efficient and sustainable buildings.
    </ClosingCta>
  );
}
