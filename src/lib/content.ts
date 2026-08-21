import type { ComponentType, SVGProps } from "react";
import { CogsIcon, ConnectorIcon, IntelligenceIcon, SprayIcon } from "@/components/ui/icons";

/**
 * Shared page gutter. 1304px cap minus the 32px inset resolves to exactly the
 * 1240px content column of the design, with its 100px gutters at 1440px wide.
 */
export const shell = "mx-auto w-full max-w-[1304px] px-5 sm:px-8";

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "#who-we-are" },
  { label: "What We Do", href: "#what-we-offer" },
  { label: "Partnerships", href: "#partnerships" },
  { label: "Blogs", href: "#blogs" },
  { label: "Contact Us", href: "#contact" },
] as const;

type Pillar = {
  title: string;
  body: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

export const pillars: Pillar[] = [
  {
    title: "AI-Driven Precision",
    body: "Real-time sensing, surface recognition and intelligent cleaning control.",
    icon: IntelligenceIcon,
  },
  {
    title: "Chemical-Free Cleaning",
    body: "High-temperature steam designed to reduce dependence on traditional cleaning chemicals.",
    icon: SprayIcon,
  },
  {
    title: "Connected Operations",
    body: "Remote monitoring, operational data and ESG reporting through the Carbon IQ platform.",
    icon: ConnectorIcon,
  },
  {
    title: "Industry-Ready Solutions",
    body: "Products developed for healthcare, property management, transport, construction & industrial environments.",
    icon: CogsIcon,
  },
];
