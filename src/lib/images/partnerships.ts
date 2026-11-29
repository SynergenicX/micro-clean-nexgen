/**
 * Partnerships page artwork (V2). Statically imported for intrinsic sizes,
 * blur placeholders and hashed, long-cached URLs — see src/lib/assets.ts.
 * Sources are the designer's exports, re-encoded as WebP.
 */
import workingTogether from "../../../public/images/partnerships/working_together.webp";

import pilotFehd from "../../../public/images/partnerships/pilot_fehd.webp";
import pilotAfcd from "../../../public/images/partnerships/pilot_afcd.webp";
import pilotLcsd from "../../../public/images/partnerships/pilot_lcsd.webp";
import pilotHa from "../../../public/images/partnerships/pilot_ha.webp";

import hkstp from "../../../public/images/partnerships/logo_hkstp.webp";
import ventureUniversity from "../../../public/images/partnerships/logo_venture_university.webp";
import founderInstitute from "../../../public/images/partnerships/logo_founder_institute.webp";
import citf from "../../../public/images/partnerships/logo_citf.webp";
import cic from "../../../public/images/partnerships/logo_cic.webp";
import fehd from "../../../public/images/partnerships/logo_fehd.webp";
import mtr from "../../../public/images/partnerships/logo_mtr.webp";
import gpa from "../../../public/images/partnerships/logo_gpa.webp";
import jlc3dp from "../../../public/images/partnerships/logo_jlc3dp.webp";
import hkpc from "../../../public/images/partnerships/logo_hkpc.webp";
import had from "../../../public/images/partnerships/logo_had.webp";
import arrow from "../../../public/images/partnerships/logo_arrow.webp";
import hardwareLab from "../../../public/images/partnerships/logo_hardware_lab.webp";
import afcd from "../../../public/images/partnerships/logo_afcd.webp";
import itc from "../../../public/images/partnerships/logo_itc.webp";

export { workingTogether };

export const pilotMarks = {
  fehd: pilotFehd,
  afcd: pilotAfcd,
  lcsd: pilotLcsd,
  ha: pilotHa,
} as const;

export const ecosystemLogos = {
  hkstp,
  ventureUniversity,
  founderInstitute,
  citf,
  cic,
  fehd,
  mtr,
  gpa,
  jlc3dp,
  hkpc,
  had,
  arrow,
  hardwareLab,
  afcd,
  itc,
} as const;
