import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { WwdApplications } from "@/components/sections/what-we-do/wwd-applications";
import { WwdCta } from "@/components/sections/what-we-do/wwd-cta";
import { WwdDelivery } from "@/components/sections/what-we-do/wwd-delivery";
import { WwdHero } from "@/components/sections/what-we-do/wwd-hero";
import { WwdPlatform } from "@/components/sections/what-we-do/wwd-platform";
import { WwdProvide } from "@/components/sections/what-we-do/wwd-provide";
import { WwdRobots } from "@/components/sections/what-we-do/wwd-robots";
import { WwdSystems } from "@/components/sections/what-we-do/wwd-systems";

export const metadata: Metadata = {
  title: "What We Do — Autonomous Hygiene for Healthier Buildings",
  description:
    "SteamBot robots, steam hygiene, clean-air intelligence and connected building analytics — delivered through RaaS, service agreements and the NexGen building intelligence platform.",
  openGraph: {
    type: "website",
    siteName: "NexGen Robotics",
    title: "Autonomous Hygiene for Healthier Buildings",
    description:
      "Three SteamBot robots, six intelligent systems and one connected platform for healthier, more efficient buildings.",
  },
};

export default function WhatWeDoPage() {
  return (
    <>
      <SiteHeader activeHref="/what-we-do" />
      <main id="main" className="flex-1">
        <WwdHero />
        <WwdProvide />
        <WwdRobots />
        <WwdApplications />
        <WwdSystems />
        <WwdPlatform />
        <WwdDelivery />
        <WwdCta />
      </main>
      <SiteFooter />
    </>
  );
}
