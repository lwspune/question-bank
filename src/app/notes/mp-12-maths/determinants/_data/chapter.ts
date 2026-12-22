import type { ChapterNote } from "@/app/notes/_types";

export const MP_MA_DT_CHAPTER: ChapterNote = {
  chapterName: "Determinants",
  title: "Determinants: MP Board Class 12 Maths",
  intro:
    "Determinants has 18 questions in this bank, all from MP Board Class 12 Maths papers of 2023 to 2026: four in 2023, four in 2024, six in 2025 and four in 2026. " +
    "Ten are one-mark objective parts: five MCQs, two blanks, two true or false lines and one one-line answer, on 2 by 2 values, |kA|, |adj A|, det(A⁻¹), singular matrices and X = A⁻¹B. " +
    "The other eight are written answers, and every year one written question and its OR came from this chapter. " +
    "The 2024 and 2026 papers set the same pair: verify (AB)⁻¹ = B⁻¹A⁻¹ for two 2 by 2 matrices, or solve two equations by the matrix method. " +
    "2025 asked an adjoint or the area of a triangle, and 2023 a proof and an equation done with row operations, which the present NCERT book no longer teaches. " +
    "Practise the 2 by 2 inverse until it is quick, write |A| ≠ 0 before you invert, and keep the order B⁻¹A⁻¹.",
  cardBlurb:
    "2 by 2 and 3 by 3 determinants, |kA| and row operations, the area of a triangle, cofactors, the adjoint and the inverse, and solving equations by the matrix method.",
  subtopicOrder: [
    "mpm-dt-properties",
    "mpm-dt-area",
    "mpm-dt-inverse",
    "mpm-dt-equations",
  ],
};
