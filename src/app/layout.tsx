import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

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
  title:
    "Micro Clean NexGen — AI-Driven Steam Robots & Commercial Cleaning Systems",
  description:
    "Micro Clean NexGen develops AI-driven steam robots and commercial cleaning systems for chemical-free disinfection, intelligent hygiene management and more sustainable operations.",
  applicationName: "Micro Clean NexGen",
  keywords: [
    "steam cleaning robots",
    "chemical-free disinfection",
    "commercial steam cleaners",
    "intelligent hygiene",
    "ESG reporting",
    "Carbon IQ",
  ],
  openGraph: {
    type: "website",
    siteName: "Micro Clean NexGen",
    title: "Smarter Steam. Cleaner Future.",
    description:
      "AI-driven steam technology for commercial, healthcare, industrial and public-sector environments.",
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
      </body>
    </html>
  );
}
