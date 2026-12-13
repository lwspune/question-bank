/**
 * MHT-CET Chemistry Biomolecules: each /notes concept -> the Learn skills a question tagged with it
 * needs. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { FUNCTIONAL_GROUPS, INTERMOLECULAR } from "./basics";

const bio = learnChapter("biomolecules");
const CARBOHYDRATES = bio("C01", "Classes of carbohydrates");
const GLUCOSE = bio("C02", "The structure of glucose");
const DI_POLY = bio("C03", "Disaccharides and polysaccharides");
const AMINO_ACIDS = bio("C04", "Amino acids");
const PEPTIDES = bio("C05", "Peptides and protein structure");
const ENZYMES = bio("C06", "Enzymes");
const NUCLEIC_ACIDS = bio("C07", "Nucleic acids");

export const BIOMOLECULES: ChapterMap = {
  bankChapter: "Biomolecules",
  notes: "biomolecules",
  skills: {
    "cetbio-classification-and-glucose-structure": [CARBOHYDRATES, GLUCOSE],
    "cetbio-glucose-reactions-and-structure-proof": [GLUCOSE, FUNCTIONAL_GROUPS],
    "cetbio-disaccharides-and-oligosaccharides": [DI_POLY],
    "cetbio-polysaccharides": [DI_POLY],
    "cetbio-amino-acid-classes-and-codes": [AMINO_ACIDS],
    "cetbio-peptides-and-protein-structure": [PEPTIDES],
    "cetbio-nucleotides-and-bases": [NUCLEIC_ACIDS],
    "cetbio-dna-double-helix-and-backbone": [NUCLEIC_ACIDS, INTERMOLECULAR],
    "cetbio-lipids-fatty-acids-and-enzymes": [ENZYMES, FUNCTIONAL_GROUPS],
  },
  cross: [],
};
