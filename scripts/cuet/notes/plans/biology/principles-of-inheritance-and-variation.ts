import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Biology, Principles of Inheritance and Variation (21 q, 2023-2026), re-cut for /notes into
 * three pages: Mendel and the inheritance patterns beyond him; Mendelian disorders; and
 * chromosomal disorders. "Genetic Disorders" held 15 rows, so the five aneuploidy rows move by id.
 * Every key re-derived 2026-12-16: all 21 agree.
 */
const plan: ReshapePlan = {
  subject: "Biology",
  chapter: "Principles of Inheritance and Variation",
  order: [
    "Mendel, Multiple Alleles and the Chromosomal Theory",
    "Mendelian Disorders",
    "Chromosomal Disorders and Aneuploidy",
  ],
  bySubtopic: {
    "Mendel, Multiple Alleles and the Chromosomal Theory": [
      "Inheritance of One Gene",
      "Chromosomal Theory, Linkage and Recombination",
      "Sex Determination",
    ],
    "Mendelian Disorders": ["Genetic Disorders"],
  },
  byPrefix: {
    "Chromosomal Disorders and Aneuploidy": ["4459062c", "d07d05d7", "67197469", "3ca5e8e1", "457be1da"],
  },
  expected: {
    "Mendel, Multiple Alleles and the Chromosomal Theory": 6,
    "Mendelian Disorders": 10,
    "Chromosomal Disorders and Aneuploidy": 5,
  },
  total: 21,
};
export default plan;
