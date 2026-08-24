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

import hkstp from "../../public/images/partner_logos/images 1.webp";
import founderInstitute from "../../public/images/partner_logos/images 2.webp";
import ventureUniversity from "../../public/images/partner_logos/images 3.webp";
import citf from "../../public/images/partner_logos/images 5.webp";
import mtr from "../../public/images/partner_logos/images 6.webp";
import fehd from "../../public/images/partner_logos/images 7.webp";
import constructionIndustryCouncil from "../../public/images/partner_logos/images 8.webp";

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
};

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

/** Order mirrors the design's logo rail, left to right. */
export const partnerLogos = [
  { src: hkstp, alt: "Hong Kong Science and Technology Parks (HKSTP)" },
  { src: ventureUniversity, alt: "Venture University" },
  { src: founderInstitute, alt: "Founder Institute" },
  { src: citf, alt: "Construction Innovation and Technology Fund (CITF)" },
  { src: constructionIndustryCouncil, alt: "Construction Industry Council" },
  { src: mtr, alt: "MTR Corporation" },
  {
    src: fehd,
    alt: "Food and Environmental Hygiene Department, Government of the HKSAR",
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
