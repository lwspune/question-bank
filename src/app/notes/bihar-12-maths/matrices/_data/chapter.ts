import type { ChapterNote } from "@/app/notes/_types";

export const BH_MA_MT_CHAPTER: ChapterNote = {
  chapterName: "Matrices",
  title: "Matrices: Bihar Board Class 12 Maths",
  intro:
    "Matrices has 35 questions in this bank from the Bihar Board papers of 2023 to 2026: 9, 8, 11 and 7 a year. " +
    "Thirty are one-mark MCQs and 5 are 2-mark answers; no 5-mark answer has come from this chapter. " +
    "Multiplication carries it with 21 questions, mostly a single product worked row into column, plus powers such as A¹⁰⁰ for the identity and A³ for a matrix whose square is 2A. " +
    "The other 14 cover the basic operations: adding and scaling matrices, equal matrices, the transpose and A + A′, and the meaning of a square matrix. " +
    "The commonest wrong option multiplies entry by entry, or returns the right numbers in the wrong shape.",
  cardBlurb:
    "Order and types, equal matrices, adding and scaling, multiplying row into column, the identity, powers of a matrix, the transpose and A + A′.",
  subtopicOrder: [
    "bhm-mt-types",
    "bhm-mt-equality",
    "bhm-mt-addition",
    "bhm-mt-multiplication",
    "bhm-mt-transpose",
  ],
};
