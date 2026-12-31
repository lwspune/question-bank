import type { ChapterNote } from "@/app/notes/_types";

export const BITM_MX_CHAPTER: ChapterNote = {
  chapterName: "Matrices",
  title: "Matrices: BITSAT Maths",
  intro:
    "Matrices has 5 past-year questions here: 4 EASY and 1 MODERATE. " +
    "They test the inverse through the determinant, one missing entry of an inverse, orthogonal matrices and a product of two related matrices. " +
    "Row by column multiplication is the skill behind all of them. " +
    "You rarely need to build a full adjoint.",
  cardBlurb:
    "Determinant and inverse, missing entries of an inverse, orthogonal matrices and matrix products.",
  subtopicOrder: [
    "bitm-mx-inverse",
  ],
};
