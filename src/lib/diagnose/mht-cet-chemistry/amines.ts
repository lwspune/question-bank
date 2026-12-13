/**
 * MHT-CET Chemistry Amines: each /notes concept -> the Learn skills a question tagged with it needs.
 * Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { INDUCTIVE, INTERMOLECULAR, ISOMERISM } from "./basics";

const am = learnChapter("amines");
const CLASSES = am("C01", "Classes and names of amines");
const PREPARING = am("C02", "Preparing amines");
const BOILING_POINTS = am("C03", "Boiling points of amines");
const BASICITY = am("C04", "Basic strength of amines");
const REACTIONS = am("C05", "Reactions and tests of amines");
const ANILINE = am("C06", "Electrophilic substitution in aniline");
const DIAZONIUM = am("C07", "Diazonium salts");

export const AMINES: ChapterMap = {
  bankChapter: "Amines",
  notes: "amines",
  skills: {
    "cetam-classes-and-formulas": [CLASSES],
    "cetam-iupac-names-and-isomers": [CLASSES, ISOMERISM],
    "cetam-h-bonding-boiling-and-solubility": [BOILING_POINTS, INTERMOLECULAR],
    "cetam-reduction-routes": [PREPARING],
    "cetam-hofmann-degradation-and-gabriel": [PREPARING],
    "cetam-basicity-and-pkb": [BASICITY, INDUCTIVE],
    "cetam-acylation-carbylamine-and-hinsberg": [REACTIONS],
    "cetam-alkylation-and-hofmann-elimination": [REACTIONS],
    "cetam-diazotisation-and-replacement": [DIAZONIUM],
    "cetam-azo-coupling": [DIAZONIUM, ANILINE],
  },
  cross: [],
};
