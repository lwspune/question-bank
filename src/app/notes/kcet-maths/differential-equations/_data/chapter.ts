import type { ChapterNote } from "@/app/notes/_types";

export const KCM_DE_CHAPTER: ChapterNote = {
  chapterName: "Differential Equations",
  title: "Differential Equations: KCET Maths",
  intro:
    "Differential Equations has 14 past-year questions in KCET Maths, from 2022 to 2026: 6 EASY, 6 MODERATE and 2 HARD. " +
    "Most of them belong to three types: order and degree, equations whose variables separate, and linear equations with an integrating factor. " +
    "Decide the type before you write anything, because each type has one fixed method. " +
    "Some questions hide the equation in a sentence about the tangent of a curve. " +
    "When the options are solutions, you can also differentiate an option and check it.",
  cardBlurb:
    "Order and degree, curves described by their tangents, separable equations and substitution, and the integrating factor.",
  subtopicOrder: [
    "kcm-de-form",
    "kcm-de-solve",
  ],
};
