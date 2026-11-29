import type { Metadata } from "next";
import { getOpenJobs, toSummary } from "@/lib/careers";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ApplyDialogProvider } from "@/components/sections/careers/apply-dialog";
import {
  CareersCta,
  CareersHero,
  CareersOpenings,
  CareersWhy,
} from "@/components/sections/careers/careers-sections";

export const metadata: Metadata = {
  title: "Careers — NexGen Robotics",
  description:
    "Join NexGen Robotics and help build autonomous hygiene technologies for smarter, healthier and more sustainable buildings. Explore open positions in robotics and engineering.",
  alternates: { canonical: "/careers" },
  openGraph: {
    title: "Build the Future of Intelligent Robotics — Careers at NexGen",
    description:
      "Explore open positions in robotics, engineering and intelligent systems at NexGen Robotics.",
  },
};

export default function CareersPage() {
  const jobs = getOpenJobs().map(toSummary);

  return (
    <>
      <SiteHeader activeHref="/careers" />
      <main id="main" className="flex-1">
        <ApplyDialogProvider
          positions={jobs.map(({ slug, title }) => ({ slug, title }))}
        >
          <CareersHero />
          <CareersWhy />
          <CareersOpenings jobs={jobs} />
          <CareersCta />
        </ApplyDialogProvider>
      </main>
      <SiteFooter />
    </>
  );
}
