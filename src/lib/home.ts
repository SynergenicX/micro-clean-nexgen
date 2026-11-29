import type { StaticImageData } from "next/image";
import {
  challengeImages,
  environmentImages,
  featureIcons,
  platformLayerImages,
  robotImages,
  systemIcons,
} from "@/lib/assets";

/** Copy and data for the V2 landing page, in page order. */

/* -- Hero feature band ---------------------------------------------------- */

export const heroFeatures = [
  {
    title: "Autonomous Operations",
    body: "AI-driven navigation and intelligent systems support autonomous facility operations.",
    icon: featureIcons.autonomous,
  },
  {
    title: "Steam-Powered Hygiene",
    body: "Controlled steam supports professional cleaning and hygiene-focused applications.",
    icon: featureIcons.steam,
  },
  {
    title: "Indoor Air Quality",
    body: "HEPA-based purification and environmental monitoring support healthier indoor spaces.",
    icon: featureIcons.air,
  },
  {
    title: "Connected Intelligence",
    body: "Fleet, hygiene, sustainability and operational data connect through one platform.",
    icon: featureIcons.connected,
  },
];

/* -- The challenge -------------------------------------------------------- */

export type ChallengeSlide = {
  label: string;
  body: string;
  image: StaticImageData;
  alt: string;
};

export const challengeSlides: ChallengeSlide[] = [
  {
    label: "Rising operating costs",
    body: "Facility and labour costs continue to increase.",
    image: challengeImages.costs,
    alt: "A cleaner mopping a lobby beneath overlays of rising cost charts",
  },
  {
    label: "Labour shortages",
    body: "Workforce instability makes consistent operations more difficult.",
    image: challengeImages.labour,
    alt: "A lone cleaner in a hospital corridor with staffing alerts showing two of six staff available",
  },
  {
    label: "Indoor air quality",
    body: "Surface cleaning alone does not address the full indoor environment.",
    image: challengeImages.air,
    alt: "A cleaner wiping a reception desk under indoor air-quality warnings",
  },
  {
    label: "Hygiene risks",
    body: "Surface and airborne contamination remain important building-health concerns.",
    image: challengeImages.hygiene,
    alt: "A cleaner disinfecting a handrail with hygiene-risk alerts highlighted around her",
  },
  {
    label: "Resource dependency",
    body: "Traditional processes can rely heavily on water, chemicals and energy.",
    image: challengeImages.resources,
    alt: "A cleaner mopping beside a trolley of chemicals with water and energy usage alerts",
  },
  {
    label: "Fragmented operations",
    body: "Cleaning, sterilization, air quality and sustainability are often managed separately.",
    image: challengeImages.fragmented,
    alt: "A collage of separate cleaning, inspection, air and chemical-handling tasks",
  },
];

/* -- The NexGen difference ------------------------------------------------ */

export const buildingSystems = [
  { title: "Cleaning", icon: systemIcons.cleaning },
  { title: "Sterilization", icon: systemIcons.sterilization },
  { title: "Air Quality", icon: systemIcons.air },
  { title: "Sustainability", icon: systemIcons.sustainability },
];

/* -- What we do ----------------------------------------------------------- */

export const offerings = [
  {
    title: "Autonomous Hygiene Robotics",
    body: "Purpose-built robotic systems combining intelligent navigation, steam technology and specialised hygiene capabilities.",
    cta: "Explore Robots",
    href: "/what-we-do",
    banner: "bg-accent-blue-soft text-accent-blue",
  },
  {
    title: "RaaS & Service Support",
    body: "Flexible Robot-as-a-Service deployment, maintenance and operational support for organisations that prefer recurring service models.",
    cta: "Explore Deployment Options",
    href: "/what-we-do",
    banner: "bg-accent-violet-soft text-accent-violet",
  },
  {
    title: "Building Intelligence",
    body: "Fleet management, hygiene analytics, environmental monitoring and ESG-related reporting connect physical operations with useful building data.",
    cta: "Explore Technology",
    href: "/what-we-do",
    banner: "bg-accent-teal-soft text-accent-teal",
  },
];

/* -- Our products --------------------------------------------------------- */

export const robots = [
  {
    title: "SteamBot Property",
    badge: "Steam + HEPA",
    use: "For commercial buildings, offices, malls, airports and transport terminals.",
    body: "Autonomous hygiene and air-quality support for high-use properties.",
    image: robotImages.property,
    alt: "A teal SteamBot Property robot on a polished lobby floor",
  },
  {
    title: "SteamBot Health",
    badge: "Steam + UV-C",
    use: "For hospitals, clinics, laboratories and elder-care environments.",
    body: "Specialised hygiene robotics for environments requiring enhanced treatment capabilities.",
    image: robotImages.health,
    alt: "A SteamBot Health robot with a glowing UV-C tower in a hospital corridor",
  },
  {
    title: "SteamBot Glass",
    badge: "Light Steam + Façade Navigation",
    use: "For high-rise towers and commercial building facades.",
    body: "Robotic facade-cleaning technology designed for complex exterior environments.",
    image: robotImages.glass,
    alt: "A SteamBot Glass robot gripping the glass facade of a high-rise tower",
  },
];

/* -- Where we work -------------------------------------------------------- */

export const environments = [
  {
    title: "Commercial Real Estate",
    body: "Offices, malls and managed commercial properties.",
    image: environmentImages.commercial,
    alt: "A bright office lobby with sofas and floor-to-ceiling glazing",
  },
  {
    title: "Healthcare",
    body: "Hospitals, clinics, laboratories and care environments.",
    image: environmentImages.healthcare,
    alt: "A nurse in a clean, sunlit hospital ward",
  },
  {
    title: "Shopping Malls",
    body: "Retail centres and shared spaces requiring continuous hygiene management.",
    image: environmentImages.malls,
    alt: "A multi-level shopping mall atrium under a glass roof",
  },
  {
    title: "Hospitality",
    body: "Hotels and guest environments requiring consistent hygiene standards.",
    image: environmentImages.hospitality,
    alt: "A hotel lounge with palm trees at sunset",
  },
  {
    title: "Government & Smart Cities",
    body: "Government buildings, public facilities and future smart-city environments.",
    image: environmentImages.government,
    alt: "A city skyline over a landscaped civic plaza",
  },
  {
    title: "Education",
    body: "Schools, universities and institutional facilities.",
    image: environmentImages.education,
    alt: "A university atrium with study tables and tiered seating",
  },
  {
    title: "Transport Infrastructure",
    body: "Stations, terminals and transit facilities with high daily footfall.",
    image: environmentImages.transport,
    alt: "Commuters walking through a long, light-filled transit concourse",
  },
  {
    title: "Airports",
    body: "Airport terminals and passenger areas requiring consistent hygiene operations.",
    image: environmentImages.airports,
    alt: "An airport departure gate with rows of seating and aircraft beyond",
  },
  {
    title: "Post-Construction",
    body: "Completed developments requiring final cleaning before client handover.",
    image: environmentImages.postConstruction,
    alt: "Two site engineers in hi-vis walking through a newly completed building",
  },
];

/* -- Why NexGen ----------------------------------------------------------- */

export const reasons = [
  {
    title: "Autonomous Robotics",
    body: "Controlled wet and dry steam designed for different surfaces, environments and cleaning requirements.",
  },
  {
    title: "Steam Technology",
    body: "Precision steam supports cleaning and hygiene operations.",
  },
  {
    title: "Air Quality",
    body: "HEPA filtration and environmental monitoring support indoor air management.",
  },
  {
    title: "Hygiene Intelligence",
    body: "Surface sensing and treatment logic support specialised hygiene applications.",
  },
  {
    title: "Sustainability",
    body: "Designed to reduce dependence on water, chemicals and unnecessary resource consumption.",
  },
  {
    title: "Building Intelligence",
    body: "Fleet, hygiene and operational data provide greater visibility across deployments.",
  },
];

/* -- Our technology ------------------------------------------------------- */

export const platformLayers = [
  {
    badge: "Layer 1",
    badgeTone: "bg-brand-green text-white",
    title: "Robotics & Hygiene Hardware",
    body: "Steam systems, HEPA filtration, UV-C where applicable, sensors, cameras and robotic hardware.",
    image: platformLayerImages.hardware,
    alt: "Steam nozzle, UV-C tube, HEPA filter, camera, LiDAR sensor and drive wheel",
  },
  {
    badge: "Layer 2",
    badgeTone: "bg-accent-blue text-white",
    title: "Edge AI & Autonomy",
    body: "LiDAR navigation, SLAM mapping, vision systems, surface recognition, route planning and on-robot decision-making.",
    image: platformLayerImages.edgeAi,
    alt: "An AI processor linked to mapping, routing, camera and security modules",
  },
  {
    badge: "Layer 3",
    badgeTone: "bg-accent-violet text-white",
    title: "Fleet & Building Intelligence",
    body: "Fleet monitoring, hygiene analytics, maintenance information, environmental data and ESG/compliance reporting.",
    image: platformLayerImages.fleet,
    alt: "A building dashboard with analytics charts and a security shield",
  },
];

/* -- Building intelligence ------------------------------------------------ */

export const platformSupports = [
  "Fleet status",
  "Maintenance insights",
  "Cleaning-cycle records",
  "Environmental data",
  "Hygiene analytics",
  "ESG & compliance reporting",
  "Equipment monitoring",
  "Multi-site visibility",
];

/* -- Platform deployment -------------------------------------------------- */

export const deploymentSteps = [
  {
    step: "01",
    title: "Site Assessment",
    body: "We review facility layout, operating conditions, surfaces, utilities and deployment requirements.",
  },
  {
    step: "02",
    title: "System Configuration",
    body: "The selected SteamBot and treatment technologies are configured for the operating environment.",
  },
  {
    step: "03",
    title: "Platform Onboarding",
    body: "Connectivity, monitoring, fleet management and building-intelligence tools are configured.",
  },
  {
    step: "04",
    title: "Operator Training",
    body: "Teams receive training covering safe operation, monitoring, overrides and routine support.",
  },
  {
    step: "05",
    title: "Live Deployment",
    body: "The first operating cycle is validated before regular deployment begins.",
  },
];
