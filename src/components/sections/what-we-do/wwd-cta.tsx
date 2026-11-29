import { ClosingCta } from "@/components/ui/closing-cta";

export function WwdCta() {
  return (
    <ClosingCta
      mesh="cta-mesh-violet"
      headingId="wwd-cta-heading"
      kicker="Next-generation building hygiene"
      title="Discover the NexGen Autonomous Hygiene Platform"
      primary={{ label: "Request a Demo", href: "/contact" }}
      secondary={{ label: "Contact Us", href: "/contact" }}
    >
      Explore purpose-built SteamBot solutions and integrated technologies for
      healthier, smarter and more sustainable building operations.
    </ClosingCta>
  );
}
