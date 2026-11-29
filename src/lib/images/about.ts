/**
 * About page artwork (V2). Static imports give intrinsic sizes, blur
 * placeholders and hashed, long-cached URLs — the same approach as lib/assets.
 */
import productRange from "../../../public/images/about/product_range.webp";
import purpose from "../../../public/images/about/purpose.webp";
import vision from "../../../public/images/about/vision.webp";
import founder from "../../../public/images/about/founder.webp";
import approachRobotics from "../../../public/images/about/approach_robotics.webp";
import approachSteam from "../../../public/images/about/approach_steam.webp";
import approachCleanAir from "../../../public/images/about/approach_clean_air.webp";
import approachBuildingIntelligence from "../../../public/images/about/approach_building_intelligence.webp";

export const aboutImages = {
  productRange,
  purpose,
  vision,
  founder,
} as const;

export const approachImages = {
  robotics: approachRobotics,
  steam: approachSteam,
  cleanAir: approachCleanAir,
  buildingIntelligence: approachBuildingIntelligence,
} as const;
