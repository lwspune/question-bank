import type { ChapterNote } from "@/app/notes/_types";

export const KEM_LC_CHAPTER: ChapterNote = {
  chapterName: "Limits and Continuity",
  title: "Limits and Continuity: KEAM Engineering Maths",
  intro:
    "Limits and Continuity has 71 past-year questions in KEAM Engineering Maths, from 2024 to 2026: 59 EASY, 12 MODERATE and none HARD. " +
    "It is one of the safest scoring chapters in the paper, because almost every question is decided by a single step. " +
    "Always begin by putting the number in. If you get an ordinary value, that is the answer and no method is needed. If you get zero over zero, look at what makes it zero and remove that factor. " +
    "Questions on continuity are the same skill in another form: two limits are set equal and one unknown is found. " +
    "Read the sign on the arrow carefully, because a limit from the left and a limit from the right can give different answers when a modulus or a greatest integer bracket is present.",
  cardBlurb:
    "Factorising and rationalising, sine and tangent limits, left and right limits, the greatest integer function, continuity of piecewise functions and points where a derivative fails.",
  subtopicOrder: [
    "kem-lc-algebraic",
    "kem-lc-trig",
    "kem-lc-onesided",
    "kem-lc-continuity",
    "kem-lc-differentiable",
  ],
};
