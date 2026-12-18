import type { ChapterNote } from "@/app/notes/_types";

export const UP_MA_MT_CHAPTER: ChapterNote = {
  chapterName: "Matrices",
  title: "Matrices: UP Board Class 12 Maths",
  intro:
    "Matrices has 47 questions in this bank, all from UP Board Class 12 Maths papers of 2023 to 2026, between 10 and 15 of them in each year. " +
    "Multiplication carries the chapter with 20 of them: products and their orders, matrix algebra with conditions like A² = A, and proofs about the rotation matrix of cos θ and sin θ. " +
    "Transposes come next, with the condition A′A = I solved for unknown entries, then sums and scalar multiples, equal matrices and the split of a square matrix into symmetric and skew-symmetric parts. " +
    "Most of the marks are careful arithmetic: write the order of every product before multiplying, and check a matrix answer by putting it back.",
  cardBlurb:
    "Order and types, equality, addition and scalar multiples, multiplication and powers, transpose, symmetric and skew-symmetric matrices, and the inverse by row operations.",
  subtopicOrder: ["upm-mt-order", "upm-mt-equality", "upm-mt-addition", "upm-mt-multiplication", "upm-mt-transpose", "upm-mt-symmetric", "upm-mt-elementary"],
};
