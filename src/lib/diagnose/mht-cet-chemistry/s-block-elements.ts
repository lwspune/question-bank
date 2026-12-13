/**
 * MHT-CET Chemistry Elements of Group 1 and 2: each /notes concept -> the Learn skills a question
 * tagged with it needs. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { HYDROGEN_PEROXIDE } from "./basics";

const sb = learnChapter("s-block-elements");
const HYDROGEN = sb("C01", "Hydrogen and its isotopes");
const TRENDS = sb("C03", "Trends in groups 1 and 2");
const REACTIONS = sb("C04", "Reactions of s-block metals");
const IONIC_COVALENT = sb("C05", "Ionic and covalent character");
const COMPOUNDS = sb("C06", "Important compounds");

export const S_BLOCK_ELEMENTS: ChapterMap = {
  bankChapter: "Elements of Group 1 and 2",
  notes: "elements-of-group-1-and-2",
  skills: {
    "cetg12-alkali-properties": [TRENDS],
    "cetg12-alkali-reactions": [REACTIONS, COMPOUNDS],
    "cetg12-beryllium-anomalies": [IONIC_COVALENT, TRENDS],
    "cetg12-alkaline-earth-reactions": [REACTIONS],
    "cetg12-hydrogen-and-peroxide": [HYDROGEN, HYDROGEN_PEROXIDE],
    "cetg12-solvay-and-lime": [COMPOUNDS],
    "cetg12-minerals-alloys-uses": [COMPOUNDS],
  },
  cross: [],
};
