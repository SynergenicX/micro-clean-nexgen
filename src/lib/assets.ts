/**
 * Every bitmap the page uses is imported here rather than referenced by URL.
 * Static imports give us three things a string `src` cannot:
 *   1. intrinsic width/height, so <Image> reserves space and never shifts layout
 *   2. an auto-generated blurDataURL for `placeholder="blur"`
 *   3. a content-hashed filename served with immutable, 1-year cache headers
 *
 * Sources are WebP; the original PNG/JPG exports live in design-assets/.
 */
import productLineup from "../../public/images/all_machines_image.webp";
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
  founder,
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

/* -- Home (V2) -------------------------------------------------------------
   Exported from the V2 Figma file's original image fills and re-encoded as
   WebP. Logos are cropped to their artwork so they size predictably. */

import brandWordmark from "../../public/images/home/logo_wordmark.webp";
import brandLockup from "../../public/images/home/logo_lockup.webp";
import brandStacked from "../../public/images/home/logo_stacked.webp";
import brandMarkWhite from "../../public/images/home/logo_mark_white.webp";

import homeHero from "../../public/images/home/hero.webp";
import homeRobotLineup from "../../public/images/home/robot_lineup.webp";
import homeIntelligenceCity from "../../public/images/home/intelligence_city.webp";

import featureAutonomous from "../../public/images/home/feature_autonomous.webp";
import featureSteam from "../../public/images/home/feature_steam.webp";
import featureAir from "../../public/images/home/feature_air.webp";
import featureConnected from "../../public/images/home/feature_connected.webp";

import challengeCosts from "../../public/images/home/challenge_costs.webp";
import challengeLabour from "../../public/images/home/challenge_labour.webp";
import challengeAir from "../../public/images/home/challenge_air.webp";
import challengeHygiene from "../../public/images/home/challenge_hygiene.webp";
import challengeResources from "../../public/images/home/challenge_resources.webp";
import challengeFragmented from "../../public/images/home/challenge_fragmented.webp";

import iconCleaning from "../../public/images/home/icon_cleaning.webp";
import iconSterilization from "../../public/images/home/icon_sterilization.webp";
import iconAir from "../../public/images/home/icon_air.webp";
import iconSustainability from "../../public/images/home/icon_sustainability.webp";

import productProperty from "../../public/images/home/product_property.webp";
import productHealth from "../../public/images/home/product_health.webp";
import productGlass from "../../public/images/home/product_glass.webp";

import whereCommercial from "../../public/images/home/where_commercial.webp";
import whereHealthcare from "../../public/images/home/where_healthcare.webp";
import whereMalls from "../../public/images/home/where_malls.webp";
import whereHospitality from "../../public/images/home/where_hospitality.webp";
import whereGovernment from "../../public/images/home/where_government.webp";
import whereEducation from "../../public/images/home/where_education.webp";
import whereTransport from "../../public/images/home/where_transport.webp";
import whereAirports from "../../public/images/home/where_airports.webp";
import wherePostConstruction from "../../public/images/home/where_post_construction.webp";

import layerHardware from "../../public/images/home/layer_hardware.webp";
import layerEdgeAi from "../../public/images/home/layer_edge_ai.webp";
import layerFleet from "../../public/images/home/layer_fleet.webp";

export const brand = {
  wordmark: brandWordmark,
  lockup: brandLockup,
  stacked: brandStacked,
  markWhite: brandMarkWhite,
} as const;

export const homeImages = {
  hero: homeHero,
  robotLineup: homeRobotLineup,
  intelligenceCity: homeIntelligenceCity,
} as const;

export const featureIcons = {
  autonomous: featureAutonomous,
  steam: featureSteam,
  air: featureAir,
  connected: featureConnected,
} as const;

export const challengeImages = {
  costs: challengeCosts,
  labour: challengeLabour,
  air: challengeAir,
  hygiene: challengeHygiene,
  resources: challengeResources,
  fragmented: challengeFragmented,
} as const;

export const systemIcons = {
  cleaning: iconCleaning,
  sterilization: iconSterilization,
  air: iconAir,
  sustainability: iconSustainability,
} as const;

export const robotImages = {
  property: productProperty,
  health: productHealth,
  glass: productGlass,
} as const;

export const environmentImages = {
  commercial: whereCommercial,
  healthcare: whereHealthcare,
  malls: whereMalls,
  hospitality: whereHospitality,
  government: whereGovernment,
  education: whereEducation,
  transport: whereTransport,
  airports: whereAirports,
  postConstruction: wherePostConstruction,
} as const;

export const platformLayerImages = {
  hardware: layerHardware,
  edgeAi: layerEdgeAi,
  fleet: layerFleet,
} as const;
