import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { PartnershipsCta } from "@/components/sections/partnerships/partnerships-cta";
import { PartnershipsHero } from "@/components/sections/partnerships/partnerships-hero";
import { PartnershipsJourney } from "@/components/sections/partnerships/partnerships-journey";
import { PartnershipsMarket } from "@/components/sections/partnerships/partnerships-market";
import { PartnershipsOpportunities } from "@/components/sections/partnerships/partnerships-opportunities";
import { PartnershipsWorkingTogether } from "@/components/sections/partnerships/partnerships-working-together";

export const metadata: Metadata = {
  title: "Partnerships — Building the Future of Healthy Buildings Together",
  description:
    "NexGen Robotics is advancing autonomous hygiene through government pilots, commercial deployment commitments and international partnerships.",
  openGraph: {
    type: "website",
    siteName: "NexGen Robotics",
    title: "Building the Future of Healthy Buildings Together",
    description:
      "Government pilots, commercial deployment, technology collaboration and regional growth opportunities with NexGen Robotics.",
  },
};

export default function PartnershipsPage() {
  return (
    <>
      <SiteHeader activeHref="/partnerships" />
      <main id="main" className="flex-1">
        <PartnershipsHero />
        <PartnershipsWorkingTogether />
        <PartnershipsMarket />
        <PartnershipsOpportunities />
        <PartnershipsJourney />
        <PartnershipsCta />
      </main>
      <SiteFooter />
    </>
  );
}
