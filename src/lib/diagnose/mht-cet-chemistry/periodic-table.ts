/**
 * MHT-CET Chemistry Modern Periodic Table: each /notes concept -> the Learn skills a question tagged
 * with it needs. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { BLOCKS, ELECTRONEGATIVITY, IONISATION, RADII } from "./basics";

const pt = learnChapter("periodic-table");
const GROUP_PERIOD = pt("C02", "Group and period from configuration");
export const METALLIC_OXIDES = pt("C07", "Metallic character and oxides");

export const PERIODIC_TABLE: ChapterMap = {
  bankChapter: "Modern Periodic Table",
  notes: "modern-periodic-table",
  skills: {
    "cetmpt-group-period-lookup": [GROUP_PERIOD],
    "cetmpt-configuration-to-block": [GROUP_PERIOD, BLOCKS],
    "cetmpt-size-trends": [RADII],
    "cetmpt-energy-trends": [IONISATION, ELECTRONEGATIVITY],
  },
  cross: [],
};
