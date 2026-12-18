import type { ChapterNote } from "@/app/notes/_types";

export const UP_MA_DT_CHAPTER: ChapterNote = {
  chapterName: "Determinants",
  title: "Determinants: UP Board Class 12 Maths",
  intro:
    "Determinants has 71 questions in this bank, all from UP Board Class 12 Maths papers of 2023 to 2026, between 15 and 23 of them in each year. " +
    "Its biggest share is one long answer: 25 questions solve three equations by the matrix method, and one system, 3x − 2y + 3z = 8 with its two partners, came 7 times. " +
    "Another 27 find an inverse, by the adjoint, from a matrix equation such as A² − 5A + 7I = O, or with the reversal law (AB)⁻¹ = B⁻¹A⁻¹. " +
    "The other 19 evaluate a determinant or prove a factored value with row and column operations. " +
    "Practise the adjoint until the nine cofactors and their signs are automatic, and check every inverse with AA⁻¹ = I.",
  cardBlurb:
    "Expanding and simplifying determinants, the adjoint and inverse of a matrix, and solving three equations by the matrix method.",
  subtopicOrder: ["upm-dt-properties", "upm-dt-adjoint", "upm-dt-solving"],
};
