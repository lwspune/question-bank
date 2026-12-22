import type { ChapterNote } from "@/app/notes/_types";

export const KA_MA_DT_CHAPTER: ChapterNote = {
  chapterName: "Determinants",
  title: "Determinants: Karnataka II PUC Maths",
  intro:
    "Determinants has 17 questions in this bank, all from Karnataka II PUC Maths board papers of 2024 to 2026: five from 2024, four from 2025 and eight from the two 2026 exams. " +
    "Every paper took the same four kinds of question from this chapter, and 2024 added a fill in the blank. " +
    "Part A has a one-mark MCQ or blank on |kA|, |AB|, |adj A| or det(A⁻¹). " +
    "Part B has a 2-mark question on the line through two points or the area of a triangle, done with determinants. " +
    "Part D has a 5-mark question that solves three equations by the matrix method. " +
    "Part E, which every candidate must answer, has a 4-mark question: show that a 2 by 2 matrix satisfies a given matrix equation, then use that equation to find A⁻¹. " +
    "The written questions repeat closely from year to year, so the marks go to a clean, complete layout: state |A| ≠ 0, transpose the cofactors, and check your answer in one equation.",
  cardBlurb:
    "Expanding determinants, |kA| and |AB|, the area of a triangle and the line through two points, cofactors, the adjoint and the inverse, and the matrix method.",
  subtopicOrder: [
    "kam-dt-properties",
    "kam-dt-area",
    "kam-dt-inverse",
    "kam-dt-equations",
  ],
};
