/**
 * HSC Chemistry Elements of Groups 16, 17 and 18: each /notes concept -> the Learn skills a
 * question tagged with it needs, and the links down to the Class 11 basics. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap, type CrossLink } from "../pilot";
import { ELECTRON_CONFIG, ELECTRONEGATIVITY, IONISATION, LE_CHATELIER, OXIDATION_NUMBERS, VSEPR } from "./basics";

const gp = learnChapter("p-block-16-17-18");
const TRENDS = gp("C01", "Trends in groups 16, 17 and 18");
const ANOMALY = gp("C02", "Why oxygen and fluorine differ");
const OX_HYDRIDES = gp("C03", "Oxidation states and hydrides");
const DIOXYGEN_OZONE = gp("C04", "Dioxygen and ozone");
const SULFUR_ALLOTROPES = gp("C05", "Allotropes of sulfur");
const SO2_H2SO4 = gp("C06", "Sulfur dioxide and sulfuric acid");
const OXOACIDS = gp("C07", "Oxoacids of sulfur and chlorine");
const CHLORINE = gp("C08", "Chlorine and hydrogen chloride");
const INTERHALOGEN = gp("C09", "Interhalogen compounds");
const NOBLE = gp("C10", "Noble gases and xenon compounds");

const SKILLS: ChapterMap["skills"] = {
  "hsccgp-configuration": [TRENDS],
  "hsccgp-noble-uses": [NOBLE],
  "hsccgp-group-trends": [TRENDS],
  "hsccgp-ionisation": [TRENDS],
  "hsccgp-physical": [TRENDS],
  "hsccgp-oxygen-anomaly": [ANOMALY],
  "hsccgp-fluorine-anomaly": [ANOMALY],
  "hsccgp-oxidation-states": [OX_HYDRIDES],
  "hsccgp-hydrides": [OX_HYDRIDES],
  "hsccgp-reactivity": [OX_HYDRIDES],
  "hsccgp-sulfur-allotropes": [SULFUR_ALLOTROPES],
  "hsccgp-other-allotropes": [SULFUR_ALLOTROPES, DIOXYGEN_OZONE],
  "hsccgp-sulfur-oxoacids": [OXOACIDS],
  "hsccgp-halogen-oxoacids": [OXOACIDS],
  "hsccgp-oxoacid-oxidation": [OXOACIDS],
  "hsccgp-dioxygen": [DIOXYGEN_OZONE],
  "hsccgp-ozone-chemistry": [DIOXYGEN_OZONE],
  "hsccgp-ozone-layer": [DIOXYGEN_OZONE],
  "hsccgp-so2": [SO2_H2SO4],
  "hsccgp-contact-process": [SO2_H2SO4],
  "hsccgp-h2so4-reactions": [SO2_H2SO4],
  "hsccgp-h2so4-uses": [SO2_H2SO4],
  "hsccgp-chlorine-reactions": [CHLORINE],
  "hsccgp-bleaching": [CHLORINE],
  "hsccgp-hcl": [CHLORINE],
  "hsccgp-interhalogen-types": [INTERHALOGEN],
  "hsccgp-interhalogen-reactions": [INTERHALOGEN],
  "hsccgp-interhalogen-shapes": [INTERHALOGEN, VSEPR],
  "hsccgp-xenon-preparation": [NOBLE],
  "hsccgp-xenon-structures": [NOBLE, VSEPR],
};

/** skill <- needs: Class 11 periodic trends, oxidation numbers and equilibrium -> groups 16 to 18. */
const CROSS: CrossLink[] = [
  { skill: TRENDS, needs: ELECTRON_CONFIG }, // ns² np⁴ to ns² np⁶
  { skill: TRENDS, needs: IONISATION },
  { skill: ANOMALY, needs: ELECTRONEGATIVITY }, // small size, high electronegativity
  { skill: OX_HYDRIDES, needs: OXIDATION_NUMBERS },
  { skill: OXOACIDS, needs: OXIDATION_NUMBERS }, // the central atom's oxidation state
  { skill: SO2_H2SO4, needs: LE_CHATELIER }, // conditions of the contact process
];

export const P_BLOCK_16_17_18: ChapterMap = {
  bankChapter: "Elements of Groups 16, 17 and 18",
  notes: "elements-of-group-16-17-and-18",
  skills: SKILLS,
  cross: CROSS,
};
