import type { StaticImageData } from "next/image";
import { ecosystemLogos, pilotMarks } from "@/lib/images/partnerships";

/** Copy and data for the V2 Partnerships page, in page order. */

/* -- Working together ----------------------------------------------------- */

export const workingTogetherParagraphs = [
  "NexGen Robotics is progressing from government pilot activity towards commercial deployment and regional expansion.",
  "Our development is supported by market engagement, a growing commercial pipeline and a strategic ecosystem spanning technology, entrepreneurship and innovation.",
];

export const progressMarkers = [
  "Government Pilots",
  "Commercial Engagement",
  "Regional Expansion",
];

type Logo = {
  src: StaticImageData;
  alt: string;
  /** Rendered logo height in px — tuned per mark so they read at one weight. */
  h: number;
};

/** Three rows, in the order the design lays them out. */
export const ecosystemRows: Logo[][] = [
  [
    {
      src: ecosystemLogos.hkstp,
      alt: "Hong Kong Science and Technology Parks (HKSTP)",
      h: 44,
    },
    { src: ecosystemLogos.ventureUniversity, alt: "Venture University", h: 50 },
    { src: ecosystemLogos.founderInstitute, alt: "Founder Institute", h: 46 },
    {
      src: ecosystemLogos.citf,
      alt: "Construction Innovation and Technology Fund (CITF)",
      h: 44,
    },
    { src: ecosystemLogos.cic, alt: "Construction Industry Council", h: 42 },
    {
      src: ecosystemLogos.fehd,
      alt: "Food and Environmental Hygiene Department, Government of the HKSAR",
      h: 42,
    },
  ],
  [
    { src: ecosystemLogos.mtr, alt: "MTR Corporation", h: 40 },
    {
      src: ecosystemLogos.gpa,
      alt: "Government Property Agency, Government of the HKSAR",
      h: 46,
    },
    { src: ecosystemLogos.jlc3dp, alt: "JLC3DP", h: 40 },
    {
      src: ecosystemLogos.hkpc,
      alt: "Hong Kong Productivity Council (HKPC)",
      h: 52,
    },
    {
      src: ecosystemLogos.had,
      alt: "Home Affairs Department, Government of the HKSAR",
      h: 44,
    },
  ],
  [
    { src: ecosystemLogos.arrow, alt: "Arrow Electronics", h: 48 },
    { src: ecosystemLogos.hardwareLab, alt: "Hardware Lab", h: 44 },
    {
      src: ecosystemLogos.afcd,
      alt: "Agriculture, Fisheries and Conservation Department, Government of the HKSAR",
      h: 46,
    },
    {
      src: ecosystemLogos.itc,
      alt: "Innovation and Technology Commission, Government of the HKSAR",
      h: 46,
    },
  ],
];

/* -- Market validation ---------------------------------------------------- */

export const governmentPilots = [
  { src: pilotMarks.fehd, alt: "Food and Environmental Hygiene Department" },
  {
    src: pilotMarks.afcd,
    alt: "Agriculture, Fisheries and Conservation Department",
  },
  { src: pilotMarks.lcsd, alt: "Leisure and Cultural Services Department" },
  { src: pilotMarks.ha, alt: "Hospital Authority" },
];

export const validationMilestones = [
  {
    icon: "document",
    badge: "USD 2M Purchase Commitment",
    title: "50 Units • Initial Deployment",
    body: "Commercial purchase commitment supporting NexGen’s transition from pilot validation toward larger-scale deployment.",
    caption: "Commercial Deployment • 50 Units",
  },
  {
    icon: "globe",
    badge: "2 International Partnerships",
    title: "Dubai • Philippines",
    body: "Overseas partnership activity supporting regional market development and NexGen’s international expansion strategy.",
    caption: "International Expansion • Regional Partnerships",
  },
] as const;

/* -- Partnership opportunities -------------------------------------------- */

export const opportunities = [
  {
    title: "Deploy",
    body: "Bring healthier building operations to your facilities through pilots and commercial deployments.",
  },
  {
    title: "Innovate",
    body: "Co-develop next-generation technologies in robotics, hygiene intelligence and sustainable facility management.",
  },
  {
    title: "Distribute",
    body: "Support planned commercial expansion through regional distribution and market development relationships.",
  },
  {
    title: "Expand",
    body: "Support international growth across Hong Kong, GBA, Southeast Asia and the Middle East.",
  },
];

/* -- Growth journey ------------------------------------------------------- */

export const growthStages = [
  {
    step: "01",
    title: "Validate",
    body: "Government and institutional pilots, supported by market engagement and commercial interest.",
  },
  {
    step: "02",
    title: "Launch",
    body: "Commercial market entry, enterprise sales and initial customer contracts.",
  },
  {
    step: "03",
    title: "Scale",
    body: "Multi-site deployments, Robotics-as-a-Service and building intelligence services.",
  },
  {
    step: "04",
    title: "Expand",
    body: "Regional distribution, manufacturing partnerships and cross-border collaboration.",
  },
];
