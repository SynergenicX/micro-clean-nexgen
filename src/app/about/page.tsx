import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { AboutApproach } from "@/components/sections/about/about-approach";
import { AboutCta } from "@/components/sections/about/about-cta";
import { AboutFounder } from "@/components/sections/about/about-founder";
import { AboutHero } from "@/components/sections/about/about-hero";
import { AboutJourney } from "@/components/sections/about/about-journey";
import { AboutPurpose } from "@/components/sections/about/about-purpose";
import { AboutVision } from "@/components/sections/about/about-vision";
import { AboutWhoWeAre } from "@/components/sections/about/about-who-we-are";

export const metadata: Metadata = {
  title: "About — Redefining Cleaning Through Clean Technology",
  description:
    "Micro Clean NexGen develops intelligent steam-cleaning products and delivers professional steam-cleaning solutions, combining advanced steam technology, automation and connected intelligence.",
  openGraph: {
    type: "website",
    siteName: "Micro Clean NexGen",
    title: "Redefining Cleaning Through Clean Technology",
    description:
      "How Micro Clean NexGen combines advanced steam technology, AI-Edge intelligence and connected data across products and professional services.",
  },
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader activeHref="/about" />
      <main id="main" className="flex-1">
        <AboutHero />
        <AboutWhoWeAre />
        <AboutPurpose />
        <AboutApproach />
        <AboutVision />
        <AboutJourney />
        <AboutFounder />
        <AboutCta />
      </main>
      <SiteFooter />
    </>
  );
}
