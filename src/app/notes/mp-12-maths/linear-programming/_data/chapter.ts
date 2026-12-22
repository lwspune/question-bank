import type { ChapterNote } from "@/app/notes/_types";

export const MP_MA_LP_CHAPTER: ChapterNote = {
  chapterName: "Linear Programming",
  title: "Linear Programming: MP Board Class 12 Maths",
  intro:
    "Linear Programming has 8 questions in this bank, all from the MP Board Class 12 papers of 2023 to 2026: two a year, Q18 and its OR, each a 3-mark written answer. " +
    "There are no objective parts from this chapter. " +
    "Every question asks you to solve a problem graphically, and six of the eight are NCERT's own examples or Exercise 12.1 problems; the other two change only the numbers. " +
    "So the surest preparation is to work every example and exercise problem of the chapter yourself. " +
    "Marks come from a neat graph with the feasible region shaded, every corner found (one of them by solving two lines together), a table of Z at each corner, and a last line that gives both the value and the point. " +
    "On an unbounded region, add the half-plane check before you call a value the minimum.",
  cardBlurb:
    "The words of a linear programming problem, the triangle on the axes, corners where two lines cross, unbounded regions and ties between two corners.",
  subtopicOrder: ["mpm-lp-graphical"],
};
