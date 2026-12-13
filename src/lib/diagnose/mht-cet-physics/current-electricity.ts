/**
 * MHT-CET Physics Current Electricity: each /notes concept -> the Learn skills a question tagged
 * with it needs. Shape: ../pilot.ts. The links below this chapter are HSC Physics' (shared).
 * Magnetic Fields uses the ammeter skill, so it is exported.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { CELLS } from "./basics";

const ce = learnChapter("current-electricity");
const KCL = ce("C01", "Kirchhoff's current law");
const KVL = ce("C02", "Kirchhoff's voltage law");
const WHEATSTONE = ce("C04", "Wheatstone's network");
const METRE_BRIDGE = ce("C05", "The metre bridge");
const POTENTIOMETER = ce("C06", "The potentiometer");
const COMPARING_EMFS = ce("C07", "Comparing emfs with a potentiometer");
const INTERNAL_RESISTANCE = ce("C08", "Internal resistance of a cell");
export const AMMETER = ce("C09", "Converting a galvanometer into an ammeter");
const VOLTMETER = ce("C10", "Converting a galvanometer into a voltmeter");

export const CURRENT_ELECTRICITY: ChapterMap = {
  bankChapter: "Current Electricity",
  notes: "current-electricity",
  skills: {
    "cetp-ce-emf-internal-resistance": [CELLS, INTERNAL_RESISTANCE],
    "cetp-ce-kcl": [KCL],
    "cetp-ce-kvl": [KVL],
    "cetp-ce-wheatstone": [WHEATSTONE],
    "cetp-ce-meter-bridge": [METRE_BRIDGE],
    "cetp-ce-potential-gradient": [POTENTIOMETER],
    "cetp-ce-compare-emf-internal-r": [COMPARING_EMFS, INTERNAL_RESISTANCE],
    "cetp-ce-ammeter-shunt": [AMMETER],
    "cetp-ce-voltmeter-series": [VOLTMETER],
  },
  cross: [],
};
