import type { Metadata } from "next";
import { termsAndConditions } from "@/lib/legal";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { LegalPage } from "@/components/sections/legal/legal-page";

export const metadata: Metadata = {
  title: "Terms & Conditions — NexGen Robotics",
  description:
    "The terms that govern use of the NexGen Robotics website, operated by Micro Clean NexGen Limited.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <SiteHeader activeHref="/terms" />
      <main id="main" className="flex-1">
        <LegalPage doc={termsAndConditions} />
      </main>
      <SiteFooter />
    </>
  );
}
