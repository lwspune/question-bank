import type { ChapterNote } from "@/app/notes/_types";

export const KA_MA_VA_CHAPTER: ChapterNote = {
  chapterName: "Vector Algebra",
  title: "Vector Algebra: Karnataka II PUC Maths",
  intro:
    "Vector Algebra has 20 questions in this bank, all from Karnataka II PUC Maths board papers of 2024 to 2026: Exam 1 of 2024 and 2025, and both exams of 2026. " +
    "Each of those four papers came to the chapter five times, in the same shape: two MCQs at Q11 and Q12, a fill in the blank from 2025 on, one 2-mark answer and one 3-mark answer (2024 set two 3-mark answers and no blank). " +
    "The dot product leads with eight questions, and a projection came on every paper. The cross product gave a 3-mark triangle area in 2024, 2025 and 2026, and the section formula a 3-mark proof in 2026. " +
    "Parts B and C print a choice, but these are short, sure answers worth choosing. " +
    "Marks are lost on small slips: the minus sign in front of the j term of a determinant, the missing half in a triangle's area, dividing a projection by the wrong length, and putting m with the wrong end point in the section formula.",
  cardBlurb:
    "Magnitude and unit vectors, adding vectors, components and direction cosines, the section formula, the dot product with angle and projection, and the cross product with areas.",
  subtopicOrder: [
    "kam-va-types",
    "kam-va-addition",
    "kam-va-components",
    "kam-va-section",
    "kam-va-dot",
    "kam-va-cross",
  ],
};
