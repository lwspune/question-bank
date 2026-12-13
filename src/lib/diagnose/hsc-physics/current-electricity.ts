/**
 * HSC Physics Current Electricity: each /notes concept -> the Learn skills a question tagged with
 * it needs, and the links down to the Class 11 basics. Shape: src/lib/diagnose/pilot.ts ChapterMap.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";
import { COMBINING_RESISTORS, CURRENT_DRIFT, EMF_CELLS, OHMS_LAW, RESISTIVITY } from "./basics";

const ce = learnChapter("current-electricity");
const JUNCTION_LAW = ce("C01", "Kirchhoff's current law");
const LOOP_LAW = ce("C02", "Kirchhoff's voltage law");
const NETWORKS = ce("C03", "Equivalent resistance of networks");
const WHEATSTONE = ce("C04", "Wheatstone's network");
const METRE_BRIDGE = ce("C05", "The metre bridge");
const POTENTIOMETER = ce("C06", "The potentiometer");
const COMPARING_EMFS = ce("C07", "Comparing emfs with a potentiometer");
const INTERNAL_RESISTANCE = ce("C08", "Internal resistance of a cell");
const AMMETER = ce("C09", "Converting a galvanometer into an ammeter");
const VOLTMETER = ce("C10", "Converting a galvanometer into a voltmeter");
// The same class, another chapter: the galvanometer being converted.
const GALVANOMETER: SkillRef = { chapter: "magnetic-fields-current", code: "C09", title: "Torque on a coil and the moving coil galvanometer" };

const SKILLS: ChapterMap["skills"] = {
  "hscpce-kirchhoff-laws": [JUNCTION_LAW, LOOP_LAW],
  "hscpce-cells-parallel": [LOOP_LAW, EMF_CELLS],
  "hscpce-networks": [NETWORKS],
  "hscpce-wheatstone": [WHEATSTONE],
  "hscpce-metre-bridge": [METRE_BRIDGE],
  "hscpce-bridge-errors": [METRE_BRIDGE],
  "hscpce-kelvin": [WHEATSTONE], // Kelvin's method is a Wheatstone network with G in one arm
  "hscpce-pot-principle": [POTENTIOMETER],
  "hscpce-pot-compare": [COMPARING_EMFS],
  "hscpce-internal-resistance": [INTERNAL_RESISTANCE],
  "hscpce-pot-vs-voltmeter": [POTENTIOMETER],
  "hscpce-ammeter": [AMMETER],
  "hscpce-voltmeter": [VOLTMETER],
  "hscpce-ideal-meters": [AMMETER, VOLTMETER],
};

/** skill <- needs: Class 11 electric current (and the galvanometer) -> current electricity. */
const CROSS: CrossLink[] = [
  { skill: JUNCTION_LAW, needs: CURRENT_DRIFT },
  { skill: LOOP_LAW, needs: OHMS_LAW },
  { skill: NETWORKS, needs: COMBINING_RESISTORS },
  { skill: POTENTIOMETER, needs: RESISTIVITY }, // a uniform wire: potential falls evenly along it
  { skill: INTERNAL_RESISTANCE, needs: EMF_CELLS },
  { skill: AMMETER, needs: GALVANOMETER },
];

export const CURRENT_ELECTRICITY: ChapterMap = {
  bankChapter: "Current Electricity",
  notes: "current-electricity",
  skills: SKILLS,
  cross: CROSS,
};
