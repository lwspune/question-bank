import type { ChapterNote } from "@/app/notes/_types";

export const KCM_DF_CHAPTER: ChapterNote = {
  chapterName: "Differentiation",
  title: "Differentiation: KCET Maths",
  intro:
    "Differentiation has 19 past-year questions in KCET Maths, from 2022 to 2026: 5 EASY, 11 MODERATE and 3 HARD. " +
    "In 2022 it gave more questions than in any other year, and since then it has given three or four a year. " +
    "Most questions look long and end short, because one step makes the function simple. " +
    "So before you differentiate, ask whether the function can be rewritten: with a substitution, a logarithm or a known expansion. " +
    "Values at one point are often asked. Then put the number in early, right after you differentiate.",
  cardBlurb:
    "Chain rule and functional rules, trigonometric derivatives, implicit, logarithmic and parametric forms, substitution, and second derivatives.",
  subtopicOrder: [
    "kcm-df-rules",
    "kcm-df-methods",
    "kcm-df-substitution",
  ],
};
