import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { AboutApproach } from "@/components/sections/about/about-approach";
import { AboutCta } from "@/components/sections/about/about-cta";
import { AboutFounder } from "@/components/sections/about/about-founder";
import { AboutHero } from "@/components/sections/about/about-hero";
import { AboutPurpose } from "@/components/sections/about/about-purpose";
import { AboutVision } from "@/components/sections/about/about-vision";
import { AboutWhoWeAre } from "@/components/sections/about/about-who-we-are";

export const metadata: Metadata = {
  title: "About — Building Smarter, Healthier Environments",
  description:
    "NexGen Robotics develops autonomous hygiene technologies that bring together intelligent cleaning, advanced steam systems, indoor air quality and connected building intelligence.",
  openGraph: {
    type: "website",
    siteName: "NexGen Robotics",
    title: "Building Smarter, Healthier Environments",
    description:
      "Robotics, steam hygiene, clean air and building intelligence — why NexGen Robotics builds autonomous hygiene for healthier buildings.",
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
        <AboutFounder />
        <AboutCta />
      </main>
      <SiteFooter />
    </>
  );
}
