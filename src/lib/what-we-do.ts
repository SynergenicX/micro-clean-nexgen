import {
  platformImages,
  provideImages,
  steambotImages,
} from "@/lib/images/what-we-do";

/** Copy and data for the V2 What We Do page, in page order. */

/* -- Hero ----------------------------------------------------------------- */

export const heroParagraphs = [
  "NexGen Robotics brings together autonomous cleaning, steam-powered hygiene, air quality management and intelligent facility operations through one integrated platform.",
  "Our technologies are designed to help organisations improve building health, optimise operations and support sustainability.",
];

/* -- What we provide ------------------------------------------------------ */

/*
 * The design labels the first card "Indoor Air Quality" and gives the fourth
 * card the second card's title ("Less Manual Labor Dependency"). Both read as
 * copy-paste slips: the artwork for the first is named "Cost Reduction" and
 * the fourth describes HEPA air purification, so they are corrected here.
 */
export const benefits = [
  {
    label: "Cost reduction",
    stat: "30–40%",
    title: "Lower Operating Costs",
    body: "Autonomous operations and smarter resource use help reduce ongoing facility costs.",
    image: provideImages.costReduction,
    alt: "Stacked coins beside a falling cost chart",
  },
  {
    label: "Labor optimization",
    stat: "40%",
    title: "Less Manual Labor Dependency",
    body: "Automation supports routine facility operations while reducing dependence on repetitive manual cleaning tasks.",
    image: provideImages.labor,
    alt: "A cleaning robot beside a schedule dashboard showing reduced staff hours",
  },
  {
    label: "Building health",
    stat: "99.99%",
    title: "Germ & Virus Reduction",
    body: "Steam disinfection and active sterilization support healthier, hygiene-focused building environments.",
    image: provideImages.buildingHealth,
    alt: "A green building protected by a shield with a medical cross",
  },
  {
    label: "Indoor air quality",
    stat: "99.97%",
    title: "Cleaner Indoor Air",
    body: "HEPA-powered purification supports continuous air-quality management within indoor environments.",
    image: provideImages.indoorAir,
    alt: "An air purifier beside an air-quality reading of Excellent",
  },
];

export const sustainabilityStats = [
  { label: "Chemical Saving", value: "100%" },
  { label: "Water Saving", value: "90%" },
  { label: "Energy Saving", value: "40%" },
  { label: "Lower Carbon Impact", value: "Up to 25%" },
];

export const sustainabilityImage = {
  src: provideImages.sustainability,
  alt: "A facilities manager standing beside an MCN IonSteam robot in a shopping centre",
};

/* -- Our robotic solutions ------------------------------------------------ */

export const steambots = [
  {
    code: "01 / Steam + HEPA",
    title: "SteamBot Property",
    tagline:
      "Autonomous hygiene for large commercial and public environments.",
    features: [
      "Steam cleaning",
      "HEPA-based filtration",
      "Shared AI intelligence platform",
    ],
    places: [
      "Commercial buildings",
      "Offices",
      "Malls",
      "Airports",
      "Transport terminals",
    ],
    image: steambotImages.property,
    alt: "A teal SteamBot Property robot steam-cleaning a marble lobby floor",
  },
  {
    code: "02 / Steam + UVC",
    title: "SteamBot Health",
    tagline:
      "Specialised robotic hygiene for healthcare and care environments.",
    features: [
      "Steam-based hygiene",
      "UVC integration",
      "Shared AI intelligence platform",
    ],
    places: ["Hospitals", "Clinics", "Laboratories", "Elder-care facilities"],
    image: steambotImages.health,
    alt: "A SteamBot Health robot with a glowing UV-C tower in a hospital corridor",
  },
  {
    code: "03 / Light Steam + Facade Navigation",
    title: "SteamBot Glass",
    tagline:
      "Robotic cleaning designed for complex exterior glass and façade environments.",
    features: [
      "Light-steam technology",
      "Facade navigation",
      "Shared AI intelligence platform",
    ],
    places: [
      "High-rise towers",
      "Commercial façades",
      "Smart-city building envelopes",
    ],
    image: steambotImages.glass,
    alt: "A SteamBot Glass robot gripping the glass facade of a high-rise tower",
  },
];

/* -- Our applications ----------------------------------------------------- */

export type ApplicationIcon =
  | "office"
  | "hospital"
  | "mall"
  | "airport"
  | "hotel"
  | "school"
  | "government"
  | "construction";

export const applications: {
  title: string;
  body: string;
  icon: ApplicationIcon;
}[] = [
  {
    title: "Commercial Real Estate",
    body: "Offices, shopping centres and commercial properties.",
    icon: "office",
  },
  {
    title: "Healthcare",
    body: "Hospitals, clinics and care environments.",
    icon: "hospital",
  },
  {
    title: "Shopping Malls",
    body: "Retail centres and shared spaces requiring continuous hygiene management.",
    icon: "mall",
  },
  {
    title: "Airports & Transport",
    body: "Airport terminals and transport infrastructure.",
    icon: "airport",
  },
  {
    title: "Hospitality",
    body: "Hotels and hospitality facilities.",
    icon: "hotel",
  },
  {
    title: "Education",
    body: "Schools, universities and learning environments.",
    icon: "school",
  },
  {
    title: "Government & Smart Cities",
    body: "Public buildings and connected urban environments.",
    icon: "government",
  },
  {
    title: "Post-Construction",
    body: "Completed developments requiring final cleaning before client handover.",
    icon: "construction",
  },
];

/* -- Our technology ------------------------------------------------------- */

export type IntelligenceSystem = {
  step: string;
  title: string;
  body: string;
  features: string[];
};

export const systems: IntelligenceSystem[] = [
  {
    step: "01",
    title: "Robotics Intelligence",
    body: "Intelligent navigation and autonomous movement.",
    features: [
      "LiDAR navigation",
      "SLAM mapping",
      "Vision systems",
      "Obstacle avoidance",
      "Route optimization",
    ],
  },
  {
    step: "02",
    title: "Clean Air Intelligence",
    body: "Filtration and monitoring for indoor environmental management.",
    features: [
      "HEPA filtration",
      "IAQ monitoring",
      "Particle detection",
      "Continuous IAQ",
      "Air reporting",
    ],
  },
  {
    step: "03",
    title: "Steam Intelligence",
    body: "Precision steam with intelligent control and resource optimization.",
    features: [
      "Precision steam",
      "Water optimization",
      "Smart pressure",
      "Surface adaptation",
      "Kill-temperature control",
    ],
  },
  {
    step: "04",
    title: "Hygiene Intelligence",
    body: "Specialised hygiene protocols and environmental treatment logic.",
    features: [
      "Steam protocols",
      "UVC integration",
      "Surface recognition",
      "Pathogen reduction",
      "Compliance logs",
    ],
  },
  {
    step: "05",
    title: "Edge AI Computing",
    body: "Intelligent onboard decisions and connected fleet operations.",
    features: [
      "Sensor fusion",
      "On-robot decisions",
      "Fleet coordination",
      "Predictive service",
      "SteamOS™",
    ],
  },
  {
    step: "06",
    title: "Safety Intelligence",
    body: "Real-time protection for people, equipment and autonomous operations.",
    features: [
      "Obstacle & people detection",
      "Emergency stop systems",
      "Collision avoidance",
      "Safe operating zones",
      "System health monitoring & fault alerts",
    ],
  },
];

/* -- How the platform works ----------------------------------------------- */

export const platformSteps = [
  {
    title: "01. Robotic Operations",
    body: "Purpose-built SteamBot systems carry out their supported hygiene tasks.",
    image: platformImages.roboticOperations,
    alt: "A compact autonomous cleaning robot in a bright lobby",
  },
  {
    title: "02. Intelligent Control",
    body: "Edge AI supports sensing, onboard decisions and fleet coordination.",
    image: platformImages.intelligentControl,
    alt: "An AI processor connected to cameras, sensors and a robotic arm",
  },
  {
    title: "03. Building Intelligence",
    body: "Monitoring and analytics support operational visibility, hygiene reporting and ESG insights.",
    image: platformImages.buildingIntelligence,
    alt: "A campus of buildings linked to a central analytics hub",
  },
];

/* -- Our delivery model --------------------------------------------------- */

export const deliveryModels = [
  {
    step: "01",
    title: "Robot as a Service (RaaS)",
    chip: "Recurring Monthly Subscription",
    body: "Deploy NexGen robotic solutions through a flexible subscription model without requiring full upfront equipment ownership.",
  },
  {
    step: "02",
    title: "Maintenance & Services",
    chip: "Annual Service Agreements",
    body: "Ongoing maintenance, technical support and service programs help keep NexGen systems reliable and operational.",
  },
  {
    step: "03",
    title: "Building Intelligence Platform",
    chip: "Connected Analytics & Reporting",
    body: "Fleet intelligence, hygiene analytics, ESG reporting and compliance insights connect robotic operations with building-level data.",
  },
];
