/**
 * HSC Chemistry Amines: each /notes concept -> the Learn skills a question tagged with it needs,
 * and the links down to the Class 11 basics. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap, type CrossLink } from "../pilot";
import { ELECTROPHILIC_SUBSTITUTION, INDUCTIVE, INTERMOLECULAR, IUPAC, RESONANCE } from "./basics";

const am = learnChapter("amines");
const CLASSES = am("C01", "Classes and names of amines");
const PREPARING = am("C02", "Preparing amines");
const BOILING = am("C03", "Boiling points of amines");
const BASIC_STRENGTH = am("C04", "Basic strength of amines");
const REACTIONS = am("C05", "Reactions and tests of amines");
const RING_SUBSTITUTION = am("C06", "Electrophilic substitution in aniline");
const DIAZONIUM = am("C07", "Diazonium salts");

/** Other Class 12 chapters' skills, linked across chapters. */
const ACID_BASE_THEORIES = learnChapter("ionic-equilibria")("C01", "Arrhenius, Brønsted and Lewis");
const SUBSTITUTION_ELIMINATION = learnChapter("halogen-derivatives")("C08", "Substitution and elimination products");
const PHENOL_REACTIONS = learnChapter("alcohols-phenols-ethers")("C07", "Reactions of phenol");

const SKILLS: ChapterMap["skills"] = {
  "hsccam-classification": [CLASSES],
  "hsccam-naming": [CLASSES],
  "hsccam-ammonolysis-gabriel": [PREPARING],
  "hsccam-reduction": [PREPARING],
  "hsccam-hofmann": [PREPARING],
  "hsccam-step-up-down": [PREPARING],
  "hsccam-boiling-isomers": [BOILING],
  "hsccam-branching-solubility": [BOILING],
  "hsccam-basic-nature": [BASIC_STRENGTH],
  "hsccam-aliphatic-order": [BASIC_STRENGTH],
  "hsccam-arylamines": [BASIC_STRENGTH],
  "hsccam-alkylation-acylation": [REACTIONS],
  "hsccam-carbylamine": [REACTIONS],
  "hsccam-nitrous-acid": [REACTIONS, DIAZONIUM],
  "hsccam-hinsberg": [REACTIONS],
  "hsccam-displacement": [DIAZONIUM],
  "hsccam-coupling": [DIAZONIUM],
  "hsccam-bromination": [RING_SUBSTITUTION],
  "hsccam-nitration-sulfonation": [RING_SUBSTITUTION],
};

/** skill <- needs: Class 11 organic basics and forces, acids and bases, alkyl halides -> amines. */
const CROSS: CrossLink[] = [
  { skill: CLASSES, needs: IUPAC },
  { skill: PREPARING, needs: SUBSTITUTION_ELIMINATION }, // ammonolysis of an alkyl halide
  { skill: BOILING, needs: INTERMOLECULAR }, // N-H hydrogen bonds
  { skill: BASIC_STRENGTH, needs: ACID_BASE_THEORIES }, // the lone pair makes a Lewis base
  { skill: BASIC_STRENGTH, needs: INDUCTIVE }, // +I effect of alkyl groups
  { skill: BASIC_STRENGTH, needs: RESONANCE }, // the lone pair spread into the ring
  { skill: RING_SUBSTITUTION, needs: ELECTROPHILIC_SUBSTITUTION },
  { skill: DIAZONIUM, needs: PHENOL_REACTIONS }, // azo coupling with phenol
];

export const AMINES: ChapterMap = {
  bankChapter: "Amines",
  notes: "amines",
  skills: SKILLS,
  cross: CROSS,
};
