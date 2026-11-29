import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ConsentManager } from "@/components/consent/consent-manager";

/* Self-hosted, latin-only, variable weight: one small woff2 covers 400–800
   and next/font inlines the @font-face + size-adjust so there is no CLS. */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

/* Article pages advertise a cover image, and an og:image has to be absolute.
   Set NEXT_PUBLIC_SITE_URL at deploy time (Vercel's own production URL is used
   automatically if it is present); the localhost fallback only affects local
   builds. */
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "NexGen Robotics — Autonomous Hygiene for Healthy Buildings",
  description:
    "NexGen Robotics develops autonomous hygiene systems that combine intelligent cleaning, steam technology, air-quality management and connected building intelligence.",
  applicationName: "NexGen Robotics",
  keywords: [
    "autonomous hygiene robots",
    "steam cleaning robots",
    "indoor air quality",
    "building intelligence",
    "robot-as-a-service",
    "ESG reporting",
  ],
  openGraph: {
    type: "website",
    siteName: "NexGen Robotics",
    title: "Smarter Buildings. Healthier Environments.",
    description:
      "Autonomous robotics, steam hygiene, air quality and building intelligence in one connected platform.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#133930",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // Next 16 stopped overriding `scroll-behavior` during route changes, so
      // `scroll-smooth` made navigation animate the whole way down the page.
      // This attribute opts back in: `auto` while a route transition runs (so
      // a new page lands at the top instantly), smooth restored afterwards for
      // in-page anchor links.
      data-scroll-behavior="smooth"
      className={`${inter.variable} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-btn focus:bg-brand-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        {children}
        <ConsentManager />
      </body>
    </html>
  );
}
