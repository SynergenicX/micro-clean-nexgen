import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ContactChannels } from "@/components/sections/contact/contact-channels";
import { ContactForms } from "@/components/sections/contact/contact-forms";
import { ContactHero } from "@/components/sections/contact/contact-hero";

export const metadata: Metadata = {
  title: "Contact Us — How Can We Help?",
  description:
    "Send Micro Clean NexGen a general, product, cleaning-service or partnership enquiry, or reach the team by phone and email.",
  openGraph: {
    type: "website",
    siteName: "Micro Clean NexGen",
    title: "Contact Micro Clean NexGen",
    description:
      "Choose the type of enquiry and send the relevant details to our team.",
  },
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader activeHref="/contact" />
      <main id="main" className="flex-1">
        <ContactHero />
        <ContactForms />
        <ContactChannels />
      </main>
      <SiteFooter />
    </>
  );
}
