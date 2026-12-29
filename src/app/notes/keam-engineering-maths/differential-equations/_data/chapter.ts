import type { ChapterNote } from "@/app/notes/_types";

export const KEM_DE_CHAPTER: ChapterNote = {
  chapterName: "Differential Equations",
  title: "Differential Equations: KEAM Engineering Maths",
  intro:
    "Differential Equations has 39 past-year questions in KEAM Engineering Maths, from 2024 to 2026: 25 EASY, 14 MODERATE and none HARD. " +
    "The integration is usually short. The marks are in naming the type of the equation, because the type fixes the whole method. " +
    "Check in this order: can x and y be put on different sides? If not, is y present only to the first power? If not, is one side the derivative of a product or a quotient? " +
    "Many questions stop at the integrating factor and do not ask for the solution at all. " +
    "When a solution is asked for, differentiating the options is a safe check.",
  cardBlurb:
    "Order and degree, forming an equation, separating the variables, substitution, integrating factors, linear equations and exact forms.",
  subtopicOrder: [
    "kem-de-order",
    "kem-de-separable",
    "kem-de-linear",
  ],
};
