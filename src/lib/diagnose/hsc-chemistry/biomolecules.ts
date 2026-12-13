/**
 * HSC Chemistry Biomolecules: each /notes concept -> the Learn skills a question tagged with it
 * needs, and the links down to the Class 11 basics. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap, type CrossLink } from "../pilot";
import { FUNCTIONAL_GROUPS, INTERMOLECULAR } from "./basics";

const bm = learnChapter("biomolecules");
const CARBOHYDRATES = bm("C01", "Classes of carbohydrates");
const GLUCOSE = bm("C02", "The structure of glucose");
const DISACCHARIDES = bm("C03", "Disaccharides and polysaccharides");
const AMINO_ACIDS = bm("C04", "Amino acids");
const PROTEINS = bm("C05", "Peptides and protein structure");
const ENZYMES = bm("C06", "Enzymes");
const NUCLEIC_ACIDS = bm("C07", "Nucleic acids");

/** Other Class 12 chapters' skills, linked across chapters. */
const CHIRALITY = learnChapter("halogen-derivatives")("C05", "Chirality and optical isomerism");
const REDOX_TESTS = learnChapter("aldehydes-ketones-acids")("C06", "Reduction and oxidation tests");
const ACID_BASE_THEORIES = learnChapter("ionic-equilibria")("C01", "Arrhenius, Brønsted and Lewis");
const CATALYST = learnChapter("chemical-kinetics")("C10", "Effect of a catalyst");

const SKILLS: ChapterMap["skills"] = {
  "hsccbm-classification": [CARBOHYDRATES],
  "hsccbm-glucose-prep": [GLUCOSE, DISACCHARIDES],
  "hsccbm-glucose-reactions": [GLUCOSE],
  "hsccbm-optical-ring": [GLUCOSE],
  "hsccbm-disaccharides": [DISACCHARIDES],
  "hsccbm-amino-acids": [AMINO_ACIDS],
  "hsccbm-peptide": [PROTEINS],
  "hsccbm-types": [PROTEINS],
  "hsccbm-levels": [PROTEINS],
  "hsccbm-enzymes": [ENZYMES],
  "hsccbm-nucleotides": [NUCLEIC_ACIDS],
  "hsccbm-dna-rna": [NUCLEIC_ACIDS],
  "hsccbm-double-helix": [NUCLEIC_ACIDS],
};

/** skill <- needs: Class 11 organic basics and forces, and the carbonyl and acid-base chapters -> biomolecules. */
const CROSS: CrossLink[] = [
  { skill: CARBOHYDRATES, needs: FUNCTIONAL_GROUPS }, // polyhydroxy aldehydes and ketones
  { skill: GLUCOSE, needs: CHIRALITY }, // chiral carbons, D and L
  { skill: GLUCOSE, needs: REDOX_TESTS }, // Tollens' and Fehling's tests
  { skill: AMINO_ACIDS, needs: ACID_BASE_THEORIES }, // the zwitter ion
  { skill: PROTEINS, needs: INTERMOLECULAR }, // hydrogen bonds hold the helix and sheet
  { skill: ENZYMES, needs: CATALYST },
];

export const BIOMOLECULES: ChapterMap = {
  bankChapter: "Biomolecules",
  notes: "biomolecules",
  skills: SKILLS,
  cross: CROSS,
};
