import { layerImages, productImages, serviceImages, wwdImages } from "@/lib/assets";

/* -- What we provide ------------------------------------------------------ */

export const provisionCards = [
  {
    step: "01",
    title: "Intelligent Cleaning Products",
    body: [
      "AI-driven steam robots and professional steam-cleaning machines developed for specialised environments and cleaning applications.",
      "Our product platform includes autonomous and semi-autonomous systems, commercial steam cleaners and heavy-duty equipment.",
    ],
    cta: "Explore Products",
    href: "#products",
  },
  {
    step: "02",
    title: "Professional Steam Cleaning Services",
    body: [
      "Professional on-site steam-cleaning services for organisations that require technology-led cleaning without operating their own equipment.",
      "Services can be adapted to different facilities, surfaces and operating conditions using appropriate steam-cleaning methods and equipment.",
    ],
    cta: "Explore Services",
    href: "#services",
  },
  {
    step: "03",
    title: "Connected Cleaning Technology",
    body: [
      "AI-Edge, sensors, IoT connectivity and Carbon IQ connect cleaning operations with intelligent monitoring and operational data.",
      "Depending on the selected system, connected capabilities can support equipment monitoring, remote diagnostics, fleet visibility and environmental reporting.",
    ],
    cta: "Explore Technology",
    href: "#technology",
  },
];

/* -- Product range -------------------------------------------------------- */

export const productRange = [
  {
    title: "Steam Window Robots",
    badge: "ClearSteam Technology",
    lead: "Designed for high-rise building applications.",
    body: "Robotic steam-cleaning technology developed for exterior glass and façade-related cleaning environments.",
    image: productImages.steamWindowRobots,
    alt: "MCN ClearSteam window robot cleaning a high-rise glass facade",
  },
  {
    title: "HEPA Steam Robots",
    badge: "CleanSteam Technology",
    lead: "Designed for malls, terminals and large indoor environments.",
    body: "Autonomous floor-cleaning technology combining steam, HEPA filtration and AI-Edge capabilities.",
    image: productImages.hepaSteamRobots,
    alt: "MCN IonSteam robot cleaning a shopping mall concourse",
  },
  {
    title: "UV-C+ Steam Robots",
    badge: "MedSteam Technology",
    lead: "Designed for healthcare and controlled environments.",
    body: "Combines steam cleaning, UV-C technology and AI-Edge capabilities for specialised healthcare applications.",
    image: productImages.uvcSteamRobots,
    alt: "MCN MedSteam robot with a UV-C tower disinfecting a hospital room",
  },
  {
    title: "HEPA Steam Cleaner",
    badge: "PureSteam Technology",
    lead: "Designed for property management and municipal cleaning.",
    body: "A professional steam-cleaning system combining commercial cleaning capability with HEPA-based filtration.",
    image: productImages.hepaSteamCleaner,
    alt: "MCN Ultra steam cleaner outside a commercial building entrance",
  },
  {
    title: "Steam Dust Suppression",
    badge: "DustSteam Technology",
    lead: "Designed for construction and dust-intensive environments.",
    body: "Combines steam technology with dust-management capabilities for construction and development sites.",
    image: productImages.steamDustSuppression,
    alt: "MCN DustSteam tracked robot suppressing dust on a construction site",
  },
  {
    title: "Precision Pro Steam Cleaner",
    badge: "ProSteam Technology",
    lead: "Designed for heavy-duty industrial applications.",
    body: "A professional high-performance steam-cleaning system developed for demanding industrial environments.",
    image: productImages.precisionProSteamCleaner,
    alt: "MicroClean MCN Ultra industrial steam cleaner beside plant machinery",
  },
];

/* -- Service areas -------------------------------------------------------- */

export const serviceAreas = [
  {
    title: "Commercial & Managed Properties",
    body: [
      "Professional steam cleaning for offices, shopping centres, managed buildings and other commercial facilities.",
      "Designed to support routine and specialised cleaning requirements across high-use indoor environments.",
    ],
    image: serviceImages.commercialProperties,
    alt: "The atrium of a modern office building with a polished stone floor",
  },
  {
    title: "Public & Municipal Facilities",
    body: [
      "Steam-cleaning services for public facilities, community spaces and government-operated environments.",
      "Suitable for organisations looking for professional cleaning support across shared and high-use public areas.",
    ],
    image: serviceImages.government,
    alt: "Municipal operatives steam-cleaning a city centre plaza",
  },
  {
    title: "Healthcare & Controlled Environments",
    body: [
      "Specialised steam-cleaning applications for healthcare and controlled environments where hygiene requirements are particularly important.",
      "Applicable MCN technologies can support additional treatment capabilities depending on the environment and selected solution.",
    ],
    image: serviceImages.healthcare,
    alt: "A nurse preparing beds in a bright hospital ward",
  },
  {
    title: "Construction Sites",
    body: [
      "Steam-based cleaning and dust-management support for construction and development environments.",
      "Services can address work areas, surfaces and residues where conventional cleaning methods may be difficult or resource-intensive.",
    ],
    image: serviceImages.construction,
    alt: "A worker damping down dust on a multi-storey construction site",
  },
  {
    title: "Industrial Facilities",
    body: [
      "Heavy-duty steam-cleaning services for factories, production areas, industrial surfaces and equipment.",
      "Designed for demanding environments requiring professional cleaning of grease, residues and difficult-to-access areas.",
    ],
    image: serviceImages.industrialFacilities,
    alt: "A long production hall lined with industrial machinery",
  },
  {
    title: "Transport & High-Footfall Facilities",
    body: [
      "Professional cleaning support for terminals and other large, high-footfall environments requiring consistent cleaning across extensive public areas.",
      "MCN technology can be selected according to the site's operating conditions and cleaning requirements.",
    ],
    image: serviceImages.transportTerminals,
    alt: "Passengers walking through a light-filled airport terminal",
  },
];

/* -- Technology platform -------------------------------------------------- */

export const steamTechnology = {
  title: "Advanced Steam Technology",
  body: "Controlled wet and dry steam can be configured according to the selected product, surface type and operating environment.",
  listLabel: "The technology is designed to support applications including:",
  list: [
    "Surface cleaning",
    "Grease and residue removal",
    "Hard-to-reach areas",
    "Porous surfaces and joints",
    "Commercial cleaning",
    "Industrial cleaning",
    "Reduced dependence on conventional chemical-intensive cleaning processes",
  ],
  note: "Different MCN products operate with different temperature, pressure and treatment capabilities according to their intended application.",
  image: wwdImages.steamTech,
  alt: "A steam cleaning head releasing jets of vapour across a hard floor",
};

export const aiEdge = {
  title: "AI-Edge Intelligence",
  body: "AI-Edge processing allows selected MCN systems to process sensor information close to the machine and support real-time operation.",
  listLabel: "Capabilities can include:",
  list: [
    "Surface sensing",
    "Autonomous route planning",
    "Obstacle detection",
    "Operating-parameter adjustment",
    "Equipment and hazard alerts",
  ],
};

export const dataFlow = {
  title: "Data Flow",
  steps: ["Device", "AI-Edge", "Connectivity", "Cloud", "Dashboard"],
};

export const treatmentTechnologies = {
  title: "Additional Treatment Technologies",
  body: "Selected MCN products incorporate additional technologies for specialised environments.",
  items: [
    {
      label: "Steam Treatment",
      body: "High-temperature steam provides the primary cleaning and thermal-treatment mechanism across the MCN platform.",
    },
    {
      label: "UV-C Technology",
      body: "MedSteam incorporates UV-C technology for specialised healthcare and controlled-environment applications.",
    },
    {
      label: "HEPA Filtration",
      body: "CleanSteam and PureSteam incorporate HEPA-based filtration capabilities for applicable indoor cleaning environments.",
    },
    {
      label: "Intelligent Safety",
      body: "Sensors, cameras and onboard intelligence can support environmental awareness, obstacle detection and safer system operation where applicable.",
    },
  ],
};

export const carbonIqPanel = {
  title: "Carbon IQ & Connected Data",
  body: "Carbon IQ connects operational information with environmental and performance data.",
  listLabel: "Depending on the deployment, connected capabilities can support:",
  list: [
    "Cleaning-cycle records",
    "Water and energy information",
    "Equipment status",
    "Fleet visibility",
    "Remote monitoring",
    "Environmental reporting",
    "Exportable operational records",
  ],
  image: wwdImages.carbonIq,
  alt: "A connected data core linked to water, energy, reporting and connectivity nodes",
};

/* -- Platform layers ------------------------------------------------------ */

export const platformLayers = [
  {
    badge: "Layer 1",
    title: "Hardware Platform",
    body: "The physical platform provides the cleaning, sensing, navigation and power technologies required by each product.",
    listLabel: "Depending on the selected system, this can include:",
    list: [
      "Wet and dry steam generation",
      "UV-C technology",
      "HEPA filtration",
      "LiDAR and cameras",
      "Navigation hardware",
      "Power-management systems",
    ],
    image: layerImages.layer1,
    alt: "Exploded view of an MCN robot with its steam, sensor and power modules",
  },
  {
    badge: "Layer 2",
    title: "AI-Edge & Software",
    body: "Onboard intelligence processes operating and sensor information in real time.",
    listLabel: "Capabilities include:",
    // The design repeats "AI-Edge processing" twice in this list; kept once.
    list: [
      "AI-Edge processing",
      "Route planning",
      "Obstacle detection",
      "Automatic parameter adjustment",
      "Carbon IQ processing",
    ],
    image: layerImages.layer2,
    alt: "An AI processing core linked to routing, analytics and security modules",
  },
  {
    badge: "Layer 3",
    title: "Cloud & Data",
    body: "Connected services provide visibility into equipment and operational information.",
    listLabel: "Capabilities can include:",
    list: [
      "Environmental dashboards",
      "Remote monitoring",
      "Fleet management",
      "Maintenance information",
      "Predictive system insights",
      "BMS / FM and API integrations",
    ],
    image: layerImages.layer3,
    alt: "A cloud platform linked to dashboards, reports and secure data stores",
  },
];

/* -- Deployment journey (carousel) ---------------------------------------- */

export const journeySteps = [
  {
    step: "01",
    title: "Site Survey",
    body: "We assess the environment and deployment requirements before configuring the selected solution.",
    listLabel: "The site survey can include:",
    list: [
      "Floor and operating-area mapping",
      "Surface assessment",
      "Water-quality checks",
      "Power availability",
      "Wi-Fi / 4G connectivity",
      "Safety requirements",
      "Operating conditions",
    ],
  },
  {
    step: "02",
    title: "Unit Calibration",
    body: "The selected MCN unit is configured for the site and intended application.",
    listLabel: "Calibration can include:",
    list: [
      "Steam pressure and temperature settings",
      "Wet / dry steam configuration",
      "UV-C calibration where applicable",
      "Surface profiles",
      "AI-Edge initialisation",
      "HEPA / filtration checks where applicable",
      "Navigation and operating parameters",
    ],
  },
  {
    step: "03",
    title: "Cloud Onboarding",
    body: "Connected systems are provisioned for monitoring and data access.",
    listLabel: "Setup can include:",
    list: [
      "Wi-Fi / 4G activation",
      "Carbon IQ provisioning",
      "Dashboard configuration",
      "Remote monitoring access",
      "User permissions",
      "Alerts and notifications",
      "Data connectivity checks",
    ],
  },
  {
    step: "04",
    title: "Operator Training",
    body: "Operators are trained before the system enters live use.",
    listLabel: "Training can cover:",
    list: [
      "Safe operating procedures",
      "System controls & Manual override",
      "Cleaning schedules",
      "Emergency procedures",
      "Routine maintenance",
      "Basic troubleshooting",
      "Operator sign-off",
    ],
  },
  {
    step: "05",
    title: "Live Commissioning",
    body: "The deployment is completed with a supervised first operating cycle.",
    listLabel: "Commissioning can include:",
    list: [
      "First supervised cleaning cycle",
      "Operational verification",
      "Sensor and data-log checks",
      "Connectivity validation",
      "Final configuration review",
      "Maintenance and support setup",
      "Service-level arrangements where applicable",
    ],
  },
];
