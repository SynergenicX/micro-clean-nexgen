/** What We Do page artwork (V2). See lib/images/about.ts for the rationale. */
import costReduction from "../../../public/images/what-we-do/provide_cost_reduction.webp";
import labor from "../../../public/images/what-we-do/provide_labor.webp";
import buildingHealth from "../../../public/images/what-we-do/provide_building_health.webp";
import indoorAir from "../../../public/images/what-we-do/provide_indoor_air.webp";
import sustainability from "../../../public/images/what-we-do/sustainability.webp";
import steamIntelligence from "../../../public/images/what-we-do/steam_intelligence.webp";
import steambotProperty from "../../../public/images/what-we-do/steambot_property.webp";
import steambotHealth from "../../../public/images/what-we-do/steambot_health.webp";
import steambotGlass from "../../../public/images/what-we-do/steambot_glass.webp";
import roboticOperations from "../../../public/images/what-we-do/platform_robotic_operations.webp";
import intelligentControl from "../../../public/images/what-we-do/platform_intelligent_control.webp";
import buildingIntelligence from "../../../public/images/what-we-do/platform_building_intelligence.webp";

export const provideImages = {
  costReduction,
  labor,
  buildingHealth,
  indoorAir,
  sustainability,
} as const;

export const steambotImages = {
  property: steambotProperty,
  health: steambotHealth,
  glass: steambotGlass,
} as const;

export const platformImages = {
  roboticOperations,
  intelligentControl,
  buildingIntelligence,
} as const;

export { steamIntelligence };
