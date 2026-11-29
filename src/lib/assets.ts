/**
 * Shared artwork for the landing page and site chrome. Each inner page keeps
 * its own registry under src/lib/images/. Static imports give us intrinsic
 * width/height (no layout shift), an auto-generated blurDataURL and
 * content-hashed, immutable-cached filenames.
 */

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
