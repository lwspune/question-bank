/**
 * HSC Chemistry Solutions: each /notes concept -> the Learn skills a question tagged with it
 * needs, and the links down to the Class 11 basics. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap, type CrossLink } from "../pilot";
import { CONCENTRATION, IDEAL_GAS, INTERMOLECULAR, MOLAR_MASS, PARTIAL_PRESSURES, VAPOUR_PRESSURE } from "./basics";

const sol = learnChapter("solutions");
const SOLUBILITY = sol("C01", "Solubility of solids and gases");
const HENRY = sol("C02", "Henry's law");
const RAOULT_TWO = sol("C03", "Raoult's law for two liquids");
const LOWERING = sol("C04", "Lowering of vapour pressure");
const BP_ELEVATION = sol("C05", "Elevation of boiling point");
const FP_DEPRESSION = sol("C06", "Depression of freezing point");
const OSMOSIS = sol("C07", "Osmosis and osmotic pressure");
const VANT_HOFF = sol("C08", "The van't Hoff factor");
const DEGREE_FROM_I = sol("C09", "Degree of dissociation from i");

const SKILLS: ChapterMap["skills"] = {
  "hsccso-solubility-factors": [SOLUBILITY],
  "hsccso-henry": [HENRY],
  "hsccso-raoult-volatile": [RAOULT_TWO],
  "hsccso-ideal-nonideal": [RAOULT_TWO],
  "hsccso-colligative-four": [LOWERING, OSMOSIS],
  "hsccso-molality": [CONCENTRATION, BP_ELEVATION],
  "hsccso-raoult-nonvolatile": [LOWERING],
  "hsccso-vp-molar-mass": [LOWERING, MOLAR_MASS],
  "hsccso-bp-diagram": [BP_ELEVATION],
  "hsccso-ebullioscopic": [BP_ELEVATION],
  "hsccso-bp-molar-mass": [BP_ELEVATION, MOLAR_MASS],
  "hsccso-cryoscopic": [FP_DEPRESSION],
  "hsccso-fp-molar-mass": [FP_DEPRESSION, MOLAR_MASS],
  "hsccso-osmosis": [OSMOSIS],
  "hsccso-vant-hoff-equation": [OSMOSIS],
  "hsccso-isotonic": [OSMOSIS],
  "hsccso-osmotic-molar-mass": [OSMOSIS, MOLAR_MASS],
  "hsccso-vant-hoff-factor": [VANT_HOFF],
  "hsccso-electrolyte-equations": [VANT_HOFF],
  "hsccso-degree-dissociation": [DEGREE_FROM_I],
};

/** skill <- needs: Class 11 gases, liquids and concentration -> solutions. */
const CROSS: CrossLink[] = [
  { skill: SOLUBILITY, needs: INTERMOLECULAR }, // like dissolves like
  { skill: HENRY, needs: PARTIAL_PRESSURES }, // solubility ∝ the gas's partial pressure
  { skill: RAOULT_TWO, needs: PARTIAL_PRESSURES }, // total pressure = sum of partial pressures
  { skill: RAOULT_TWO, needs: VAPOUR_PRESSURE },
  { skill: LOWERING, needs: VAPOUR_PRESSURE },
  { skill: BP_ELEVATION, needs: CONCENTRATION }, // ΔT_b = K_b m, molality
  { skill: OSMOSIS, needs: IDEAL_GAS }, // π = MRT has the gas equation's form
];

export const SOLUTIONS: ChapterMap = {
  bankChapter: "Solutions",
  notes: "solutions",
  skills: SKILLS,
  cross: CROSS,
};
