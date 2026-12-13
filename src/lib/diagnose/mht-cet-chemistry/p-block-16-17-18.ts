/**
 * MHT-CET Chemistry Elements of Group 16, 17 and 18: each /notes concept -> the Learn skills a
 * question tagged with it needs. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { HYBRIDISATION, OXIDATION_NUMBERS, VSEPR } from "./basics";

const pb = learnChapter("p-block-16-17-18");
const TRENDS = pb("C01", "Trends in groups 16, 17 and 18");
const OXYGEN_FLUORINE = pb("C02", "Why oxygen and fluorine differ");
const HYDRIDES = pb("C03", "Oxidation states and hydrides");
const OZONE = pb("C04", "Dioxygen and ozone");
const SULFUR_ALLOTROPES = pb("C05", "Allotropes of sulfur");
const SO2_H2SO4 = pb("C06", "Sulfur dioxide and sulfuric acid");
const OXOACIDS = pb("C07", "Oxoacids of sulfur and chlorine");
const CHLORINE = pb("C08", "Chlorine and hydrogen chloride");
const INTERHALOGENS = pb("C09", "Interhalogen compounds");
const NOBLE_GASES = pb("C10", "Noble gases and xenon compounds");

export const P_BLOCK_16_17_18: ChapterMap = {
  bankChapter: "Elements of Group 16, 17 and 18",
  notes: "elements-of-group-16-17-and-18",
  skills: {
    "cetg16-chalcogen-trends": [TRENDS, OXYGEN_FLUORINE],
    "cetg16-hydrides": [HYDRIDES, HYBRIDISATION],
    "cetg16-oxygen-and-ozone": [OZONE],
    "cetg16-sulphur-and-compounds": [SULFUR_ALLOTROPES, SO2_H2SO4],
    "cetg16-halogen-properties": [TRENDS, CHLORINE],
    "cetg16-halogen-oxoacids": [OXOACIDS, OXIDATION_NUMBERS],
    "cetg16-interhalogens": [INTERHALOGENS, VSEPR],
    "cetg16-noble-gases-and-xenon": [NOBLE_GASES, VSEPR],
  },
  cross: [],
};
