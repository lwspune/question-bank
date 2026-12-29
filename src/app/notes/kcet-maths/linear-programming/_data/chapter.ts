import type { ChapterNote } from "@/app/notes/_types";

export const KCM_LP_CHAPTER: ChapterNote = {
  chapterName: "Linear Programming",
  title: "Linear Programming: KCET Maths",
  intro:
    "Linear Programming has 7 past-year questions in KCET Maths, from 2022 to 2026: 5 EASY and 2 MODERATE. " +
    "The favourite idea is a tie: the best value is the same at two neighbouring corners, and so at every point between them. " +
    "One question on this idea was printed twice, in 2022 and in 2024, with the same five corner points. " +
    "The other questions ask for the largest value, for the corners themselves, or for the meaning of the terms. " +
    "You rarely need a full graph: find where the lines cross, and check each point in every condition.",
  cardBlurb:
    "Terms, constraints from a story, corner points, the largest and smallest value, and ties between two corners.",
  subtopicOrder: [
    "kcm-lp-forming",
    "kcm-lp-optimum",
  ],
};
