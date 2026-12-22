import type { ChapterNote } from "@/app/notes/_types";

export const MP_MA_DE_CHAPTER: ChapterNote = {
  chapterName: "Differential Equations",
  title: "Differential Equations: MP Board Class 12 Maths",
  intro:
    "Differential Equations has 20 questions in this bank, all from MP Board Class 12 Maths papers of 2023 to 2026: five in 2023, five in 2024, four in 2025 and six in 2026. " +
    "Ten are one-mark objective parts: one MCQ, two blanks, three true or false lines and four one-word or one-sentence answers, on order, degree, counting arbitrary constants and the integrating factor. " +
    "The other ten are written answers of 2, 3 and 4 marks, and every paper had at least one written question and its OR from this chapter. " +
    "Three of those are linear equations, four separate the variables, two verify a given solution and one is homogeneous. " +
    "The paper repeats itself: x dy/dx + 2y = x² came in 2023 and 2025, dy/dx = (1 + y²)/(1 + x²) in 2023 and 2026, and one equation's order or degree in 2023, 2024 and 2026. " +
    "Learn the integrating factor until it is quick, write every step of a solution on its own line, and keep the constant C in every general solution.",
  cardBlurb:
    "Order and degree, verifying a solution and counting its constants, separating the variables, a curve through a point, y = vx for homogeneous equations, and the integrating factor for linear ones.",
  subtopicOrder: [
    "mpm-de-order",
    "mpm-de-solutions",
    "mpm-de-separable",
    "mpm-de-homogeneous",
    "mpm-de-linear",
  ],
};
