import type { ChapterNote } from "@/app/notes/_types";

export const BH_MA_DT_CHAPTER: ChapterNote = {
  chapterName: "Determinants",
  title: "Determinants: Bihar Board Class 12 Maths",
  intro:
    "Determinants has 39 questions in this bank from the Bihar Board papers of 2023 to 2026, rising from 6 in 2023 to 14 in 2025 and 11 in 2026. " +
    "Twenty-four are one-mark MCQs, 10 are 2-mark answers and 5 are 5-mark answers. " +
    "Thirty-two are about the determinant itself: 2 by 2 values and equations, expanding a 3 by 3, the properties that make a determinant zero, and factorising determinants with letters, which is what every year's 5-mark proof asks. " +
    "The other 7 find an adjoint or an inverse, including (AB)⁻¹ for two 3 by 3 matrices as a 5-mark answer in 2025. " +
    "Before expanding any determinant with large numbers, check whether one row or column is a multiple or a sum of the others: ten questions are zero for exactly that reason.",
  cardBlurb:
    "2 by 2 and 3 by 3 determinants, the properties that give zero, factorising determinants with letters, the adjoint and the inverse.",
  subtopicOrder: [
    "bhm-dt-properties",
    "bhm-dt-inverse",
  ],
};
