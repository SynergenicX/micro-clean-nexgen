import {
  capabilityIcons,
  layerImages,
  productImages,
  serviceImages,
} from "@/lib/assets";

/* -- The Challenge -------------------------------------------------------- */

export const challengePoints = [
  "Inconsistent cleaning results",
  "High labour dependency",
  "Chemical exposure",
  "Water and energy waste",
  "Limited operational visibility",
  "Poor environmental reporting",
  "Difficult-to-clean surfaces and environments",
];

/* -- What we do ----------------------------------------------------------- */

type Offering = {
  title: string;
  body: string;
  cta: string;
  /** Tailwind classes for the tinted banner: background then text colour. */
  banner: string;
};

export const offerings: Offering[] = [
  {
    title: "Intelligent Cleaning Products",
    body: "AI-driven robots and professional steam-cleaning machines designed for specialised commercial, industrial and public-sector environments.",
    cta: "Explore Products",
    banner: "bg-accent-blue-soft text-accent-blue",
  },
  {
    title: "Professional Steam Cleaning Services",
    body: "On-site steam-cleaning solutions for organisations that need professional cleaning support without operating their own equipment.",
    cta: "Explore Services",
    banner: "bg-accent-violet-soft text-accent-violet",
  },
  {
    title: "Connected Cleaning Technology",
    // The design duplicates this sentence mid-string; kept as the single
    // intended sentence.
    body: "AI-Edge, Carbon IQ, sensors and connected monitoring technologies that support intelligent operation, performance visibility and environmental reporting.",
    cta: "Explore Technology",
    banner: "bg-accent-teal-soft text-accent-teal",
  },
];

/* -- Product suite -------------------------------------------------------- */

export const products = [
  {
    title: "Steam Window Robots",
    badge: "ClearSteam Technology",
    body: "Designed for high-rise building applications.",
    image: productImages.steamWindowRobots,
    alt: "MCN ClearSteam window robot cleaning a high-rise glass facade",
  },
  {
    title: "HEPA Steam Robots",
    badge: "CleanSteam Technology",
    body: "Designed for malls, terminals and large indoor environments.",
    image: productImages.hepaSteamRobots,
    alt: "MCN IonSteam robot cleaning a shopping mall concourse",
  },
  {
    title: "UV-C+ Steam Robots",
    badge: "MedSteam Technology",
    body: "Designed for healthcare and controlled environments.",
    image: productImages.uvcSteamRobots,
    alt: "MCN MedSteam robot with a UV-C tower disinfecting a hospital room",
  },
  {
    title: "HEPA Steam Cleaner",
    badge: "PureSteam Technology",
    body: "Designed for property management and municipal cleaning.",
    image: productImages.hepaSteamCleaner,
    alt: "MCN Ultra steam cleaner outside a commercial building entrance",
  },
  {
    title: "Steam Dust Suppression",
    badge: "DustSteam Technology",
    body: "Designed for construction and dust-intensive environments.",
    image: productImages.steamDustSuppression,
    alt: "MCN DustSteam tracked robot suppressing dust on a construction site",
  },
  {
    title: "Precision Pro Steam Cleaner",
    badge: "ProSteam Technology",
    body: "Designed for heavy-duty industrial applications.",
    image: productImages.precisionProSteamCleaner,
    alt: "MicroClean MCN Ultra industrial steam cleaner beside plant machinery",
  },
];

/* -- Why MCN -------------------------------------------------------------- */

export const capabilities = [
  {
    title: "High-Performance Steam",
    body: "Controlled wet and dry steam designed for different surfaces, environments and cleaning requirements.",
    icon: capabilityIcons.steam,
  },
  {
    title: "AI-Edge Intelligence",
    body: "Onboard processing supports real-time decisions, obstacle detection and autonomous operations.",
    icon: capabilityIcons.aiEdge,
  },
  {
    title: "Surface-Aware Cleaning",
    body: "Sensors and cameras help identify surface types and adjust steam temperature, pressure and dwell time.",
    icon: capabilityIcons.surface,
  },
  {
    title: "Connected Fleet Management",
    body: "Wi-Fi and 4G connectivity support fleet monitoring, system alerts and remote diagnostics.",
    icon: capabilityIcons.fleet,
  },
  {
    title: "Environmental Data",
    body: "Carbon IQ tracks operational and environmental information for reporting and continuous improvement.",
    icon: capabilityIcons.environmental,
  },
  {
    title: "Scalable Deployment",
    body: "Solutions can be deployed across healthcare, commercial, industrial, construction and public-sector environments.",
    icon: capabilityIcons.deployment,
  },
];

/* -- Technology layers ---------------------------------------------------- */

export const layers = [
  {
    badge: "Layer 1",
    title: "Hardware",
    body: "Steam generation, sterilisation technologies, sensors, navigation and power systems.",
    image: layerImages.layer1,
    alt: "Exploded view of an MCN robot with its steam, sensor and power modules",
  },
  {
    badge: "Layer 2",
    title: "AI and Software",
    body: "Onboard intelligence supports surface sensing, route planning, real-time decisions and Carbon IQ processing.",
    image: layerImages.layer2,
    alt: "An AI processing core linked to routing, analytics and security modules",
  },
  {
    badge: "Layer 3",
    title: "Cloud and Data",
    body: "Connected dashboards support remote monitoring, fleet management, maintenance insights and environmental reporting.",
    image: layerImages.layer3,
    alt: "A cloud platform linked to dashboards, reports and secure data stores",
  },
];

/* -- Our services --------------------------------------------------------- */

type Service = {
  title: string;
  image: (typeof serviceImages)[keyof typeof serviceImages];
  alt: string;
};

export const services: Service[] = [
  {
    title: "Commercial & Managed Properties",
    image: serviceImages.commercialProperties,
    alt: "The atrium of a modern office building with a polished stone floor",
  },
  {
    title: "Public & Municipal Facilities",
    image: serviceImages.government,
    alt: "Municipal operatives steam-cleaning a city centre plaza",
  },
  {
    title: "Healthcare & Controlled Environments",
    image: serviceImages.healthcare,
    alt: "A nurse preparing beds in a bright hospital ward",
  },
  {
    title: "Construction Sites",
    image: serviceImages.construction,
    alt: "A worker damping down dust on a multi-storey construction site",
  },
  {
    title: "Industrial Facilities",
    image: serviceImages.industrialFacilities,
    alt: "A long production hall lined with industrial machinery",
  },
  {
    title: "Transport & High-Footfall Facilities",
    image: serviceImages.transportTerminals,
    alt: "Passengers walking through a light-filled airport terminal",
  },
];

/* -- Sustainable operations ----------------------------------------------- */

export const sustainabilityPoints = [
  "Water-use monitoring",
  "Energy-consumption tracking",
  "Chemical-reduction reporting",
  "Carbon-related reporting",
  "Cleaning-cycle records",
  "Compliance documentation",
  "ESG dashboard integration",
];

/* -- Deployment journey --------------------------------------------------- */

export const deploymentSteps = [
  {
    step: "01",
    title: "Site Survey",
    body: "We review the site, surfaces, utilities, connectivity and safety requirements.",
  },
  {
    step: "02",
    title: "Unit Calibration",
    body: "We configure steam settings, treatment systems and operating profiles for the selected application.",
  },
  {
    step: "03",
    title: "Cloud Onboarding",
    body: "We connect the system to the required network, Carbon IQ platform and monitoring tools.",
  },
  {
    step: "04",
    title: "Operator Training",
    body: "Operators receive training on safe use, scheduling, overrides and routine maintenance.",
  },
  {
    step: "05",
    title: "Live Commissioning",
    body: "We complete the first supervised cycle, verify system performance and prepare the solution for operation.",
  },
];

/* -- Footer --------------------------------------------------------------- */

export const footerColumns = [
  {
    heading: "Company",
    links: [
      { label: "About", href: "#who-we-are" },
      { label: "What We Do", href: "#what-we-offer" },
      { label: "Partnerships", href: "#partnerships" },
      { label: "Blogs", href: "#blogs" },
      { label: "Contact Us", href: "#contact" },
    ],
  },
  {
    heading: "Solutions",
    links: [
      { label: "Smart Steam Robots", href: "#product-suite" },
      { label: "Commercial Steam Cleaners", href: "#services" },
      { label: "MedSteam", href: "#product-suite" },
      { label: "DustSteam", href: "#product-suite" },
      { label: "Carbon IQ", href: "#sustainability" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "#privacy" },
      { label: "Cookie Policy", href: "#cookies" },
      { label: "Terms and Conditions", href: "#terms" },
    ],
  },
];

/**
 * Reproduced verbatim from the approved design. Worth verifying before
 * go-live: the street address and email read like agency placeholder data.
 */
export const contactDetails = {
  office:
    "3787 Jerry Dove Drive, Florence, South Carolina, 29501, United States.",
  phone: "843-496-7759",
  fax: "02-222264303",
  email: "info@mastershub.com",
  website: "www.microcleannexgen.com",
};
