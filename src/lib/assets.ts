/**
 * Every bitmap the page uses is imported here rather than referenced by URL.
 * Static imports give us three things a string `src` cannot:
 *   1. intrinsic width/height, so <Image> reserves space and never shifts layout
 *   2. an auto-generated blurDataURL for `placeholder="blur"`
 *   3. a content-hashed filename served with immutable, 1-year cache headers
 *
 * Sources are WebP; the original PNG/JPG exports live in design-assets/.
 */
import heroMachines from "../../public/images/hero_img.webp";
import logoMark from "../../public/images/logo_main.webp";
import productLineup from "../../public/images/all_machines_image.webp";
import carbonIq from "../../public/images/carbon_iq_feature.webp";
import founder from "../../public/images/founder.webp";
import ourPurpose from "../../public/images/our_purpose_img.webp";
import ourVision from "../../public/images/our_vision_img.webp";
import workingTogether from "../../public/images/working_together_img.webp";

import wwdSteamTech from "../../public/images/where-we_do_page/our_technology_section_img_1.webp";
import wwdCarbonIq from "../../public/images/where-we_do_page/our_technology_section_img_2.webp";
import wwdProvide from "../../public/images/where-we_do_page/what_we_provide.webp";

import validationAfcd from "../../public/images/public_sector_validation/image_1.webp";
import validationFehd from "../../public/images/public_sector_validation/image_2.webp";

import approachSteam from "../../public/images/our_approach/advanced_steam_technology.webp";
import approachAi from "../../public/images/our_approach/ai_edge_intelligence.webp";
import approachData from "../../public/images/our_approach/connected_data.webp";
import approachServices from "../../public/images/our_approach/products_and_professional_services.webp";

/* Supplied icon artwork. Next serves statically imported .svg unoptimized, so
   these ship as-is with no transform step. */
import carbonIqBadge from "../../public/icons/carbon_iq_feature.png";
import iconSteam from "../../public/icons/high_performance _steam.svg";
import iconAiEdge from "../../public/icons/ai_edge_intelligence.svg";
import iconSurface from "../../public/icons/surface_aware_cleaning.svg";
import iconFleet from "../../public/icons/connected_fleet_management.svg";
import iconEnvironmental from "../../public/icons/environmental_data.svg";
import iconDeployment from "../../public/icons/Scalable_deployment.svg";

import logo1 from "../../public/images/partner_logos/image_1.webp";
import logo2 from "../../public/images/partner_logos/image_2.webp";
import logo3 from "../../public/images/partner_logos/image_3.webp";
import logo4 from "../../public/images/partner_logos/image_4.webp";
import logo5 from "../../public/images/partner_logos/image_5.webp";
import logo6 from "../../public/images/partner_logos/image_6.webp";
import logo7 from "../../public/images/partner_logos/image_7.webp";
import logo8 from "../../public/images/partner_logos/image_8.webp";
import logo9 from "../../public/images/partner_logos/image_9.webp";
import logo10 from "../../public/images/partner_logos/image_10.webp";
import logo11 from "../../public/images/partner_logos/image_11.webp";
import logo12 from "../../public/images/partner_logos/image_12.webp";
import logo13 from "../../public/images/partner_logos/image_13.webp";
import logo14 from "../../public/images/partner_logos/image_14.webp";
import logo15 from "../../public/images/partner_logos/image_15.webp";

import janitorRoom from "../../public/images/traditional_cleaning/traditional_cleaning_img (3).webp";
import cleaningSupplies from "../../public/images/traditional_cleaning/traditional_cleaning_img (2).webp";
import bathroomChemicals from "../../public/images/traditional_cleaning/traditional_cleaning_img (1).webp";

import steamWindowRobots from "../../public/images/mcn_ultra_technology/steam_window_robots.webp";
import hepaSteamRobots from "../../public/images/mcn_ultra_technology/hepa_steam_robots.webp";
import uvcSteamRobots from "../../public/images/mcn_ultra_technology/uvc_plus_steam_robots.webp";
import hepaSteamCleaner from "../../public/images/mcn_ultra_technology/hepa_steam_cleaner.webp";
import steamDustSuppression from "../../public/images/mcn_ultra_technology/steam_dust_suppression.webp";
import precisionProSteamCleaner from "../../public/images/mcn_ultra_technology/precision_pro_steam_cleaner.webp";

import layer1 from "../../public/images/our_technology_landing/layer_1.webp";
import layer2 from "../../public/images/our_technology_landing/layer_2.webp";
import layer3 from "../../public/images/our_technology_landing/layer_3.webp";

import healthcare from "../../public/images/where_we_work/connect_with_communities.webp";
import commercialProperties from "../../public/images/where_we_work/commercial_properties.webp";
import transportTerminals from "../../public/images/where_we_work/transport_and_terminals.webp";
import construction from "../../public/images/where_we_work/construction.webp";
import industrialFacilities from "../../public/images/where_we_work/industrial_facilities.webp";
import government from "../../public/images/where_we_work/government_and_municipalities.webp";
import automotive from "../../public/images/where_we_work/automotive.webp";

export {
  carbonIq,
  carbonIqBadge,
  founder,
  heroMachines,
  logoMark,
  ourPurpose,
  ourVision,
  productLineup,
  workingTogether,
};

export const wwdImages = {
  steamTech: wwdSteamTech,
  carbonIq: wwdCarbonIq,
  provide: wwdProvide,
} as const;

/**
 * Marks for the public-sector pilot cards. The supplied
 * public_sector_validation/image_3 is a byte-for-byte repeat of image_1
 * (AFCD) rather than the Home Affairs mark the design calls for, so the HAD
 * card borrows the lock-up already in partner_logos. Swap `had` here when the
 * proper asset arrives.
 */
export const validationMarks = {
  fehd: validationFehd,
  afcd: validationAfcd,
  had: logo14,
} as const;

export const approachImages = {
  steam: approachSteam,
  ai: approachAi,
  data: approachData,
  services: approachServices,
} as const;

export const capabilityIcons = {
  steam: iconSteam,
  aiEdge: iconAiEdge,
  surface: iconSurface,
  fleet: iconFleet,
  environmental: iconEnvironmental,
  deployment: iconDeployment,
} as const;

/**
 * Order follows the Partnerships page grid, where the marks are laid out
 * statically and the sequence is visible. The landing rail scrolls, so it
 * reuses the same list.
 */
export const partnerLogos = [
  { src: logo1, alt: "Hong Kong Science and Technology Parks (HKSTP)" },
  { src: logo3, alt: "Venture University" },
  { src: logo2, alt: "Founder Institute" },
  { src: logo4, alt: "Construction Innovation and Technology Fund (CITF)" },
  { src: logo7, alt: "Construction Industry Council" },
  {
    src: logo6,
    alt: "Food and Environmental Hygiene Department, Government of the HKSAR",
  },
  { src: logo5, alt: "MTR Corporation" },
  { src: logo13, alt: "Government Property Agency, Government of the HKSAR" },
  { src: logo10, alt: "JLC3DP" },
  { src: logo15, alt: "Hong Kong Productivity Council (HKPC)" },
  { src: logo14, alt: "Home Affairs Department, Government of the HKSAR" },
  { src: logo8, alt: "Arrow Electronics" },
  { src: logo12, alt: "Hardware Lab" },
  {
    src: logo9,
    alt: "Agriculture, Fisheries and Conservation Department, Government of the HKSAR",
  },
  {
    src: logo11,
    alt: "Innovation and Technology Commission, Government of the HKSAR",
  },
] as const;

/** The overlapping three-photo collage in "Traditional Cleaning". */
export const challengeCollage = {
  back: {
    src: janitorRoom,
    alt: "Cardboard boxes, mops, cloths and a step ladder crowding a room mid-clean",
  },
  front: {
    src: cleaningSupplies,
    alt: "A gloved hand holding a caddy of brushes, cloths and chemical bottles",
  },
  inset: {
    src: bathroomChemicals,
    alt: "Hazard-labelled chemical sprays beside staff cleaning a bathroom",
  },
} as const;

export const productImages = {
  steamWindowRobots,
  hepaSteamRobots,
  uvcSteamRobots,
  hepaSteamCleaner,
  steamDustSuppression,
  precisionProSteamCleaner,
} as const;

export const layerImages = { layer1, layer2, layer3 } as const;

/**
 * The service-area photography. `automotive` is not placed in the current
 * design revision; it is kept here so the asset stays wired up if that card
 * comes back.
 */
export const serviceImages = {
  commercialProperties,
  government,
  healthcare,
  construction,
  industrialFacilities,
  transportTerminals,
  automotive,
} as const;
