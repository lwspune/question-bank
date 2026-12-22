import type { ChapterNote } from "@/app/notes/_types";

export const KA_MA_DE_CHAPTER: ChapterNote = {
  chapterName: "Differential Equations",
  title: "Differential Equations: Karnataka II PUC Maths",
  intro:
    "Differential Equations has 12 questions in this bank, all from Karnataka II PUC board papers of 2024 to 2026: three from each of the four papers (2024, 2025, and the March and April papers of 2026). " +
    "Every paper followed the same plan. A one-mark Part A item on order or degree (three fill in the blanks and one MCQ), a short written answer of 2 or 3 marks (separating the variables three times, verifying a solution once), and a 5-mark linear equation in Part D. " +
    "Each of the written questions is an NCERT example or exercise, or very close to one, so the book's worked examples are the best practice. " +
    "Homogeneous equations are in the book, but none of these four papers asked one. " +
    "For the 5-mark question, write the standard form, P and Q, the integrating factor, the integral and the final answer each on its own line, and keep the constant C until a given condition fixes it.",
  cardBlurb:
    "Order and degree, general and particular solutions, verifying a solution, separating the variables, a curve through a point, and the integrating factor for linear equations.",
  subtopicOrder: [
    "kam-de-order",
    "kam-de-solutions",
    "kam-de-separable",
    "kam-de-linear",
  ],
};
