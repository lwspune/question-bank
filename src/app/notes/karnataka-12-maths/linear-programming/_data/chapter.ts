import type { ChapterNote } from "@/app/notes/_types";

export const KA_MA_LP_CHAPTER: ChapterNote = {
  chapterName: "Linear Programming",
  title: "Linear Programming: Karnataka II PUC Maths",
  intro:
    "Linear Programming has 5 questions in this bank, all from Karnataka II PUC board papers of 2024 to 2026. " +
    "One is a Part A multiple choice item on the non-negative constraints (2024). " +
    "The other four are full graphical problems, one in each paper, set as the OR choice of the first question in Part E, the part every candidate must answer. " +
    "Three of those four come straight from the NCERT chapter and the fourth flips one sign of an NCERT example, so working every example and Exercise 12.1 problem yourself is the best preparation. " +
    "The marks come in steps: both lines drawn from their intercepts, the correct side shaded, every corner named (one found by solving two equations together), a table of Z at the corners, and a final line giving the value and the point. " +
    "When the paper says maximise and minimise, write both answers.",
  cardBlurb:
    "The vocabulary of a linear programming problem, corners where two lines cross, greater-than constraints that move the region off the origin, and two corners that tie.",
  subtopicOrder: ["kam-lp-graphical"],
};
