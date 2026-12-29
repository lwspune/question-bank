import type { ChapterNote } from "@/app/notes/_types";

export const KEM_LI_CHAPTER: ChapterNote = {
  chapterName: "Linear Inequalities",
  title: "Linear Inequalities: KEAM Engineering Maths",
  intro:
    "Linear Inequalities has 31 past-year questions in KEAM Engineering Maths, from 2024 to 2026: 25 EASY, 6 MODERATE and none HARD. " +
    "The algebra is easy, and the marks are lost in small things: a sign that was not turned after dividing by a negative number, or a round bracket in place of a square one. " +
    "So write every step, and turn the sign in the same line in which you divide. " +
    "When x is in a denominator, never multiply across, because you do not know its sign. Bring everything to one side and use a sign line. " +
    "Testing one number from your answer takes a few seconds and is worth it.",
  cardBlurb:
    "Linear and double inequalities, word problems and shaded regions, modulus inequalities, and sign lines for fractions and products.",
  subtopicOrder: [
    "kem-li-linear",
    "kem-li-modulus",
    "kem-li-sign",
  ],
};
