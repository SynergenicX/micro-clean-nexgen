import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { PartnershipsCollaborate } from "@/components/sections/partnerships/partnerships-collaborate";
import { PartnershipsCta } from "@/components/sections/partnerships/partnerships-cta";
import { PartnershipsHero } from "@/components/sections/partnerships/partnerships-hero";
import { PartnershipsTracks } from "@/components/sections/partnerships/partnerships-tracks";
import { PartnershipsValidation } from "@/components/sections/partnerships/partnerships-validation";
import { PartnershipsWorkingTogether } from "@/components/sections/partnerships/partnerships-working-together";

export const metadata: Metadata = {
  title: "Partnerships — Building Cleaner Futures Through Collaboration",
  description:
    "Micro Clean NexGen works with public-sector organisations, technology partners and innovation ecosystems to validate, develop and scale smarter cleaning solutions.",
  openGraph: {
    type: "website",
    siteName: "Micro Clean NexGen",
    title: "Building Cleaner Futures Through Collaboration",
    description:
      "Public-sector pilots, commercial deployment, technology collaboration and sustainability projects with Micro Clean NexGen.",
  },
};

export default function PartnershipsPage() {
  return (
    <>
      <SiteHeader activeHref="/partnerships" />
      <main id="main" className="flex-1">
        <PartnershipsHero />
        <PartnershipsWorkingTogether />
        <PartnershipsValidation />
        <PartnershipsTracks />
        <PartnershipsCollaborate />
        <PartnershipsCta />
      </main>
      <SiteFooter />
    </>
  );
}
