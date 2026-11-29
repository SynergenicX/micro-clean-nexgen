import type { Metadata } from "next";
import { privacyPolicy } from "@/lib/legal";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { LegalPage } from "@/components/sections/legal/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy — NexGen Robotics",
  description:
    "How Micro Clean NexGen Limited (NexGen Robotics) collects, uses and protects personal information through its website, including cookies and your rights.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <SiteHeader activeHref="/privacy-policy" />
      <main id="main" className="flex-1">
        <LegalPage doc={privacyPolicy} />
      </main>
      <SiteFooter />
    </>
  );
}
