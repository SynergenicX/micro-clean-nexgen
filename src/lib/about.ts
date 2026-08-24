import { approachImages } from "@/lib/assets";

/* -- Who we are ----------------------------------------------------------- */

export const whoWeAreParagraphs = [
  "Micro Clean NexGen is a clean-technology company focused on improving how professional cleaning is delivered.",
  "We develop AI-driven steam robots and professional steam-cleaning machines while also applying our technology through specialised steam-cleaning services.",
  "Our approach combines physical cleaning technology, onboard intelligence and connected data to support more efficient, measurable and responsible operations.",
  "Our products and services are designed for commercial, industrial, public-sector and other specialised operating environments.",
];

/* -- Our purpose ---------------------------------------------------------- */

export const purposeParagraphs = [
  "Traditional cleaning methods can consume significant amounts of water, energy and chemicals while creating ongoing operational and environmental costs.",
  "Micro Clean NexGen was created to develop a smarter alternative.",
  "Our purpose is to combine advanced steam technology, intelligent systems and professional cleaning expertise to improve cleaning performance while reducing unnecessary resource consumption and dependence on conventional chemical-intensive processes.",
];

/* -- Our approach --------------------------------------------------------- */

export const approach = [
  {
    title: "Advanced Steam Technology",
    body: "Controlled wet and dry steam supports different surfaces, environments and professional cleaning requirements.",
    image: approachImages.steam,
    alt: "A polished steam nozzle releasing a controlled plume above a ringed base",
  },
  {
    title: "AI-Edge Intelligence",
    body: "Onboard processing supports real-time sensing, operational decisions, route planning and autonomous capabilities where applicable.",
    image: approachImages.ai,
    alt: "A glowing green processor module on a machined disc",
  },
  {
    title: "Connected Data",
    body: "IoT connectivity and Carbon IQ support equipment monitoring, operational visibility and environmental data reporting.",
    image: approachImages.data,
    alt: "A violet data core linked to reporting and analytics modules",
  },
  {
    title: "Products & Professional Services",
    body: "Our technology is delivered through both specialised cleaning products and professional steam-cleaning services for different operational environments.",
    image: approachImages.services,
    alt: "A central hub linked to hospital, industrial, transport and construction facilities",
  },
];

/* -- Our vision ----------------------------------------------------------- */

export const visionParagraphs = [
  "Our vision goes beyond improving individual cleaning tasks.",
  "Micro Clean NexGen aims to build a cleaner and more resource-conscious future by developing technologies and services that improve efficiency, reduce waste and create longer-term operational value.",
  "Our direction is shaped by circular-economy principles, responsible resource use and the belief that cleaning technology should contribute to better environmental outcomes as well as better cleaning performance.",
  "We want organisations to move beyond short-term cleaning solutions toward smarter systems that can deliver lasting value.",
];

/* -- Our journey ---------------------------------------------------------- */

export const journeyParagraphs = [
  "Micro Clean NexGen has evolved from advanced steam-cleaning technology into a broader clean-tech platform combining intelligent products, professional services and connected systems.",
  "Our journey includes the development of AI-driven cleaning technology, commercial steam-cleaning equipment, public-sector pilot programmes, professional steam-cleaning services and continued development of AI-Edge and Carbon IQ capabilities.",
  "Through real-world testing, commercial engagement and collaboration with public-sector, technology and innovation partners, we continue to refine our solutions and prepare them for wider deployment.",
];

/**
 * The design leaves this collage as empty placeholders. Three of the four
 * approach visuals are reused, chosen to read as the arc of the journey:
 * the founding steam technology, the intelligence layer built on top, and
 * the real-world deployment it now reaches.
 */
export const journeyCollage = {
  back: {
    src: approachImages.services,
    alt: "A central hub linked to hospital, industrial, transport and construction facilities",
  },
  front: {
    src: approachImages.steam,
    alt: "A polished steam nozzle releasing a controlled plume",
  },
  inset: {
    src: approachImages.ai,
    alt: "A glowing green processor module on a machined disc",
  },
} as const;

/* -- Founder -------------------------------------------------------------- */

export const founderMessage = [
  "At Micro Clean NexGen, our goal has always been bigger than creating better cleaning machines.",
  "We are building technology that helps organisations rethink how cleaning can be delivered — with greater intelligence, better resource efficiency and a stronger focus on long-term environmental responsibility.",
  "What started as a vision for advanced steam-cleaning technology has grown into a broader clean-tech platform combining robotics, AI, connected systems and environmental intelligence.",
  "Our journey continues through product development, real-world testing, partnerships and collaboration with organisations that share the same ambition for smarter and more sustainable operations.",
  "We believe the future of cleaning will not be defined by more chemicals or more resource consumption. It will be defined by intelligent systems that deliver measurable performance while helping protect the environment.",
];

export const founderDetails = {
  name: "W. Sanjeewa Amarasinghe",
  role: "Founder & CEO",
  company: "Micro Clean NexGen",
};
