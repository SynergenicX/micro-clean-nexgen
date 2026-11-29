import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { HomeChallenge } from "@/components/sections/home/home-challenge";
import { HomeCta } from "@/components/sections/home/home-cta";
import { HomeDeployment } from "@/components/sections/home/home-deployment";
import { HomeDifference } from "@/components/sections/home/home-difference";
import { HomeEnvironments } from "@/components/sections/home/home-environments";
import { HomeHero } from "@/components/sections/home/home-hero";
import { HomeIntelligence } from "@/components/sections/home/home-intelligence";
import { HomeProducts } from "@/components/sections/home/home-products";
import { HomeTechnology } from "@/components/sections/home/home-technology";
import { HomeWhatWeDo } from "@/components/sections/home/home-what-we-do";
import { HomeWhoWeAre } from "@/components/sections/home/home-who-we-are";
import { HomeWhy } from "@/components/sections/home/home-why";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <HomeHero />
        <HomeWhoWeAre />
        <HomeChallenge />
        <HomeDifference />
        <HomeWhatWeDo />
        <HomeProducts />
        <HomeEnvironments />
        <HomeWhy />
        <HomeTechnology />
        <HomeIntelligence />
        <HomeDeployment />
        <HomeCta />
      </main>
      <SiteFooter />
    </>
  );
}
