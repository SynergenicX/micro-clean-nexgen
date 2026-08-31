import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { WwdCta } from "@/components/sections/what-we-do/wwd-cta";
import { WwdHero } from "@/components/sections/what-we-do/wwd-hero";
import { WwdJourney } from "@/components/sections/what-we-do/wwd-journey";
import { WwdLayers } from "@/components/sections/what-we-do/wwd-layers";
import { WwdProducts } from "@/components/sections/what-we-do/wwd-products";
import { WwdProvide } from "@/components/sections/what-we-do/wwd-provide";
import { WwdServices } from "@/components/sections/what-we-do/wwd-services";
import { WwdTechnology } from "@/components/sections/what-we-do/wwd-technology";

export const metadata: Metadata = {
  title: "What We Do — Intelligent Cleaning Built for Real-World Operations",
  description:
    "MCN Ultra products, professional steam-cleaning services and connected cleaning technology for commercial, industrial and public-sector environments.",
  openGraph: {
    type: "website",
    siteName: "Micro Clean NexGen",
    title: "Intelligent Cleaning. Built for Real-World Operations.",
    description:
      "Six MCN Ultra product lines, professional steam-cleaning services and the AI-Edge and Carbon IQ technology platform behind them.",
  },
};

export default function WhatWeDoPage() {
  return (
    <>
      <SiteHeader activeHref="/what-we-do" />
      <main id="main" className="flex-1">
        <WwdHero />
        <WwdProvide />
        <WwdProducts />
        <WwdServices />
        <WwdTechnology />
        <WwdLayers />
        <WwdJourney />
        <WwdCta />
      </main>
      <SiteFooter />
    </>
  );
}
