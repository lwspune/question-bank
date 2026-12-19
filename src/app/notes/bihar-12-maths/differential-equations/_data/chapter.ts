import type { ChapterNote } from "@/app/notes/_types";

export const BH_MA_DE_CHAPTER: ChapterNote = {
  chapterName: "Differential Equations",
  title: "Differential Equations: Bihar Board Class 12 Maths",
  intro:
    "Differential Equations has 26 questions in this bank from the Bihar Board papers of 2023 to 2026: 9, 8, 2 and 7 a year. " +
    "Fifteen are one-mark MCQs, 7 are 2-mark answers and 4 are 5-mark answers. " +
    "Variables separable leads with 13, and one equation, dy/dx = e^(x+y), was set four times. " +
    "Linear equations add 9, five of them MCQs that ask only for the integrating factor. " +
    "Homogeneous equations add 2 and order and degree 2. " +
    "The 5-mark answers are split evenly: two homogeneous equations by y = vx, and two linear ones, one of which needs v = 1/y first.",
  cardBlurb:
    "Order and degree, separating the variables, splitting e^(x+y), y = vx for homogeneous equations, the integrating factor and the linear solution.",
  subtopicOrder: [
    "bhm-de-order",
    "bhm-de-separable",
    "bhm-de-homogeneous",
    "bhm-de-linear",
  ],
};
