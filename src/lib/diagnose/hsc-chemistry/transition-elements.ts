/**
 * HSC Chemistry Transition and Inner Transition Elements: each /notes concept -> the Learn skills a
 * question tagged with it needs, and the links down to the Class 11 basics. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap, type CrossLink } from "../pilot";
import {
  ADSORPTION_CATALYSIS,
  BALANCING_ON,
  BLOCKS,
  ELECTRON_CONFIG,
  IONISATION,
  OXIDATION_NUMBERS,
  OXIDATION_REDUCTION,
  RADII,
} from "./basics";

const tr = learnChapter("transition-elements");
const D_CONFIG = tr("C01", "Electronic configuration of d-block elements");
const OX_STATES = tr("C02", "Variable oxidation states");
const RADII_IE = tr("C03", "Atomic radii and ionisation enthalpy");
const MAGNETIC_COLOUR = tr("C04", "Magnetic moment and colour");
const CATALYSTS_ALLOYS = tr("C05", "Catalysts, complexes and alloys");
const METALLURGY = tr("C06", "Metallurgy and iron");
const PERMANGANATE = tr("C07", "Potassium permanganate and dichromate");
const LANTHANOIDS = tr("C08", "Lanthanoids");
const ACTINOIDS = tr("C09", "Actinoids");

const SKILLS: ChapterMap["skills"] = {
  "hscctr-d-series": [D_CONFIG],
  "hscctr-ion-config": [D_CONFIG],
  "hscctr-ox-states": [OX_STATES],
  "hscctr-half-filled": [OX_STATES, D_CONFIG],
  "hscctr-radii-ie": [RADII_IE],
  "hscctr-magnetic": [MAGNETIC_COLOUR],
  "hscctr-colour": [MAGNETIC_COLOUR],
  "hscctr-kmno4": [PERMANGANATE],
  "hscctr-k2cr2o7": [PERMANGANATE],
  "hscctr-redox-balance": [PERMANGANATE, BALANCING_ON],
  "hscctr-common-props": [CATALYSTS_ALLOYS],
  "hscctr-interstitial": [CATALYSTS_ALLOYS],
  "hscctr-alloys": [CATALYSTS_ALLOYS],
  "hscctr-metallurgy": [METALLURGY],
  "hscctr-blast-furnace": [METALLURGY],
  "hscctr-iron-forms": [METALLURGY],
  "hscctr-van-arkel": [METALLURGY],
  "hscctr-ln-config": [LANTHANOIDS],
  "hscctr-ln-contraction": [LANTHANOIDS],
  "hscctr-ln-properties": [LANTHANOIDS],
  "hscctr-ac-series": [ACTINOIDS],
  "hscctr-ln-vs-ac": [ACTINOIDS, LANTHANOIDS],
};

/** skill <- needs: Class 11 atomic structure, periodic trends and redox -> the d and f blocks. */
const CROSS: CrossLink[] = [
  { skill: D_CONFIG, needs: ELECTRON_CONFIG },
  { skill: OX_STATES, needs: OXIDATION_NUMBERS },
  { skill: RADII_IE, needs: RADII },
  { skill: RADII_IE, needs: IONISATION },
  { skill: CATALYSTS_ALLOYS, needs: ADSORPTION_CATALYSIS },
  { skill: METALLURGY, needs: OXIDATION_REDUCTION }, // the ore is reduced to the metal
  { skill: LANTHANOIDS, needs: BLOCKS }, // the f-block
];

export const TRANSITION_ELEMENTS: ChapterMap = {
  bankChapter: "Transition and Inner Transition Elements",
  notes: "transition-and-inner-transition-elements",
  skills: SKILLS,
  cross: CROSS,
};
