/**
 * MHT-CET Chemistry Transition and Inner Transition Elements: each /notes concept -> the Learn skills
 * a question tagged with it needs. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { BLOCKS, ELECTRON_CONFIG, RADII } from "./basics";

const tr = learnChapter("transition-elements");
const D_CONFIG = tr("C01", "Electronic configuration of d-block elements");
const OXIDATION_STATES = tr("C02", "Variable oxidation states");
const RADII_IONISATION = tr("C03", "Atomic radii and ionisation enthalpy");
const MAGNETIC_COLOUR = tr("C04", "Magnetic moment and colour");
const CATALYSTS_ALLOYS = tr("C05", "Catalysts, complexes and alloys");
const METALLURGY = tr("C06", "Metallurgy and iron");
const LANTHANOIDS = tr("C08", "Lanthanoids");
const ACTINOIDS = tr("C09", "Actinoids");

export const TRANSITION_ELEMENTS: ChapterMap = {
  bankChapter: "Transition and Inner Transition Elements",
  notes: "transition-and-inner-transition-elements",
  skills: {
    "cettr-position-and-series": [D_CONFIG, BLOCKS],
    "cettr-d-electron-count": [D_CONFIG, ELECTRON_CONFIG],
    "cettr-physical-properties-and-ionisation": [RADII_IONISATION],
    "cettr-oxidation-state-range": [OXIDATION_STATES],
    "cettr-colour-of-ions": [MAGNETIC_COLOUR],
    "cettr-spin-only-moment": [MAGNETIC_COLOUR, D_CONFIG],
    "cettr-alloys-ores-and-catalysts": [CATALYSTS_ALLOYS, METALLURGY],
    "cettr-f-block-membership": [LANTHANOIDS, ACTINOIDS],
    "cettr-f-configurations": [LANTHANOIDS, ELECTRON_CONFIG],
    "cettr-lanthanoid-contraction": [LANTHANOIDS, RADII],
    "cettr-lanthanoid-compounds-and-properties": [LANTHANOIDS],
  },
  cross: [],
};
