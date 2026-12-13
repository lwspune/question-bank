/**
 * MHT-CET Chemistry Aldehydes, Ketones and Carboxylic Acids: each /notes concept -> the Learn skills a
 * question tagged with it needs. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { IUPAC } from "./basics";
import { WURTZ_GRIGNARD } from "./halogen-derivatives";

const ald = learnChapter("aldehydes-ketones-acids");
const CLASSES = ald("C01", "Classes and names");
const PREPARING = ald("C03", "Preparing aldehydes and ketones");
const BOILING_POINTS = ald("C04", "Boiling points and solubility");
const NUCLEOPHILIC_ADDITION = ald("C05", "Nucleophilic addition");
export const REDUCTION_OXIDATION = ald("C06", "Reduction and oxidation tests");
const ALDOL = ald("C07", "Aldol and Cannizzaro reactions");
const PREPARING_ACIDS = ald("C08", "Preparing carboxylic acids");
const ACID_STRENGTH = ald("C09", "Acid strength of carboxylic acids");
const ACID_REACTIONS = ald("C10", "Reactions of carboxylic acids");

export const ALDEHYDES_KETONES_ACIDS: ChapterMap = {
  bankChapter: "Aldehydes, Ketones and Carboxylic Acids",
  notes: "aldehydes-ketones-and-carboxylic-acids",
  skills: {
    "cetald-named-carboxylic-acids": [CLASSES],
    "cetald-formula-ketone-classes-and-properties": [CLASSES, BOILING_POINTS],
    "cetald-iupac-priority-and-drawn-names": [CLASSES, IUPAC],
    "cetald-rosenmund-stephen-and-dibal": [PREPARING],
    "cetald-grignard-and-cadmium-routes": [PREPARING, WURTZ_GRIGNARD],
    "cetald-etard-and-side-chain-oxidation": [PREPARING],
    "cetald-addition-derivatives": [NUCLEOPHILIC_ADDITION],
    "cetald-aldol-and-cannizzaro": [ALDOL],
    "cetald-clemmensen-wolff-kishner-and-hydride": [REDUCTION_OXIDATION],
    "cetald-oxidation-and-tests": [REDUCTION_OXIDATION],
    "cetald-acid-properties-and-preparation": [PREPARING_ACIDS, BOILING_POINTS, ACID_STRENGTH],
    "cetald-acid-derivatives": [ACID_REACTIONS],
  },
  cross: [],
};
