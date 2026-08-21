import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Capabilities } from "@/components/sections/capabilities";
import { Challenge } from "@/components/sections/challenge";
import { Deployment } from "@/components/sections/deployment";
import { FinalCta } from "@/components/sections/final-cta";
import { Hero } from "@/components/sections/hero";
import { PartnerRail } from "@/components/sections/partner-rail";
import { Pillars } from "@/components/sections/pillars";
import { ProductSuite } from "@/components/sections/product-suite";
import { Services } from "@/components/sections/services";
import { Sustainability } from "@/components/sections/sustainability";
import { TechnologyLayers } from "@/components/sections/technology-layers";
import { WhatWeDo } from "@/components/sections/what-we-do";
import { WhoWeAre } from "@/components/sections/who-we-are";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <Hero />
        <PartnerRail />
        <Pillars />
        <WhoWeAre />
        <Challenge />
        <WhatWeDo />
        <ProductSuite />
        <Services />
        <Capabilities />
        <TechnologyLayers />
        <Sustainability />
        <Deployment />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
