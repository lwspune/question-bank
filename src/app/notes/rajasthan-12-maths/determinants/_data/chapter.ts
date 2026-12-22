import type { ChapterNote } from "@/app/notes/_types";

export const RJ_MA_DT_CHAPTER: ChapterNote = {
  chapterName: "Determinants",
  title: "Determinants: Rajasthan Board Class 12 Maths",
  intro:
    "Determinants has 15 questions in this bank, all from Rajasthan Board Class 12 Maths papers of 2020, 2023, 2025 and 2026: three in 2020, three in 2023, five in 2025 and four in 2026. " +
    "Eight are objective parts of Section A in 2023, 2025 and 2026 (three MCQs, two blanks and three very short answers), and seven of them ask for the value of a determinant; three of those values are 0 for a reason you can see without expanding." +
    "Q7 of 2023, 2025 and 2026 was set on the triangle determinant: two areas and one proof that three points are collinear. " +
    "2023 also asked a proof by taking common factors out of rows and columns, and the 2020 paper, on the old syllabus, asked a similar proof, a definition of singular matrices and three equations by the matrix method. " +
    "To win these marks, expand along the line with the most zeros, give the reason with every 0, take an area without its sign and in square units, and write |A| ≠ 0 before you find an inverse.",
  cardBlurb:
    "Values of 2 by 2 and 3 by 3 determinants, zero determinants and common factors, the area of a triangle and collinear points, the adjoint and inverse, and the matrix method.",
  subtopicOrder: [
    "rjm-dt-value",
    "rjm-dt-triangle",
    "rjm-dt-adjoint",
    "rjm-dt-system",
  ],
};
