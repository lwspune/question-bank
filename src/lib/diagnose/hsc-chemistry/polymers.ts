/**
 * HSC Chemistry Introduction to Polymer Chemistry: each /notes concept -> the Learn skills a
 * question tagged with it needs, and the links down to the Class 11 basics. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap, type CrossLink } from "../pilot";
import { ALKENE_ADDITION, FUNCTIONAL_GROUPS, INTERMOLECULAR, MOLAR_MASS } from "./basics";

const po = learnChapter("polymers");
const CLASSES = po("C01", "Monomers, polymers and classes");
const BY_FORCES = po("C02", "Elastomers, fibres and plastics");
const MODES = po("C03", "Addition and condensation polymerization");
const ADDITION_POLYMERS = po("C04", "Polythene and Teflon");
const NYLONS_POLYESTERS = po("C05", "Nylons and polyesters");
const RESINS = po("C06", "Bakelite and other resins");
const RUBBER = po("C07", "Natural and synthetic rubber");

/** Other Class 12 chapters' skills, linked across chapters. */
const ACID_REACTIONS = learnChapter("aldehydes-ketones-acids")("C10", "Reactions of carboxylic acids");
const PHENOL_REACTIONS = learnChapter("alcohols-phenols-ethers")("C07", "Reactions of phenol");

const SKILLS: ChapterMap["skills"] = {
  "hsccpo-source": [CLASSES],
  "hsccpo-structure": [CLASSES],
  "hsccpo-modes": [MODES],
  "hsccpo-forces": [BY_FORCES],
  "hsccpo-copolymers": [CLASSES],
  "hsccpo-natural-rubber": [RUBBER],
  "hsccpo-synthetic-rubbers": [RUBBER],
  "hsccpo-addition-polymers": [ADDITION_POLYMERS],
  "hsccpo-nylons": [NYLONS_POLYESTERS],
  "hsccpo-polyesters-resins": [NYLONS_POLYESTERS, RESINS],
  "hsccpo-degree-polymerization": [CLASSES, MOLAR_MASS],
};

/** skill <- needs: Class 11 forces and organic basics, and the acid and phenol chapters -> polymers. */
const CROSS: CrossLink[] = [
  { skill: BY_FORCES, needs: INTERMOLECULAR }, // the forces between chains decide the class
  { skill: MODES, needs: ALKENE_ADDITION }, // addition polymerization of alkenes
  { skill: MODES, needs: FUNCTIONAL_GROUPS }, // condensation joins two functional groups
  { skill: NYLONS_POLYESTERS, needs: ACID_REACTIONS }, // amide and ester links
  { skill: RESINS, needs: PHENOL_REACTIONS }, // bakelite from phenol and formaldehyde
];

export const POLYMERS: ChapterMap = {
  bankChapter: "Introduction to Polymer Chemistry",
  notes: "introduction-to-polymer-chemistry",
  skills: SKILLS,
  cross: CROSS,
};
