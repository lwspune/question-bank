import type { ChapterNote } from "@/app/notes/_types";

export const KEM_LP_CHAPTER: ChapterNote = {
  chapterName: "Linear Programming",
  title: "Linear Programming: KEAM Engineering Maths",
  intro:
    "Linear Programming has 12 past-year questions in KEAM Engineering Maths, from 2024 to 2026: 8 EASY, 4 MODERATE and none HARD. " +
    "The whole chapter rests on one fact: the best value of a linear expression is reached at a corner of the region. " +
    "So the work is to find the corners correctly. A point where two lines meet is a corner only if it satisfies all the other conditions too. " +
    "In many questions the corners, or five points to test, are already given. Then substitution is all that is needed. " +
    "A quick sketch with the cuts on the axes prevents most mistakes.",
  cardBlurb:
    "Feasible region, finding and counting corner points, greatest and least values, unbounded regions and more than one best point.",
  subtopicOrder: [
    "kem-lp-region",
    "kem-lp-optimum",
  ],
};
