/**
 * Every bitmap the page uses is imported here rather than referenced by URL.
 * Static imports give us three things a string `src` cannot:
 *   1. intrinsic width/height, so <Image> reserves space and never shifts layout
 *   2. an auto-generated blurDataURL for `placeholder="blur"`
 *   3. a content-hashed filename served with immutable, 1-year cache headers
 */
import heroMachines from "../../public/images/hero_img.png";
import logoMark from "../../public/images/logo_main.png";
import productLineup from "../../public/images/all_machines_image.png";

import hkstp from "../../public/images/partner_logos/images 1.png";
import founderInstitute from "../../public/images/partner_logos/images 2.png";
import ventureUniversity from "../../public/images/partner_logos/images 3.png";
import citf from "../../public/images/partner_logos/images 5.png";
import mtr from "../../public/images/partner_logos/images 6.png";
import fehd from "../../public/images/partner_logos/images 7.png";
import constructionIndustryCouncil from "../../public/images/partner_logos/images 8.png";

export { heroMachines, logoMark, productLineup };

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
