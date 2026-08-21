import { SiteHeader } from "@/components/layout/site-header";
import { Hero } from "@/components/sections/hero";
import { PartnerRail } from "@/components/sections/partner-rail";
import { Pillars } from "@/components/sections/pillars";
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
      </main>
    </>
  );
}
