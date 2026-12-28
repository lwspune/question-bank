import type { ChapterNote } from "@/app/notes/_types";

export const KEM_BT_CHAPTER: ChapterNote = {
  chapterName: "Binomial Theorem",
  title: "Binomial Theorem: KEAM Engineering Maths",
  intro:
    "Binomial Theorem has 32 past-year questions in KEAM Engineering Maths, from 2024 to 2026: 18 EASY, 14 MODERATE and none HARD. " +
    "One line, the general term, answers about two thirds of them. Write it, collect the power of x, and set this power equal to what the question wants. " +
    "If the equation for r has no whole number solution, the coefficient is 0. KEAM has used this more than once. " +
    "The remaining questions add coefficients, and there you never expand. You put a number in place of x. " +
    "Keep the sign and the constant inside the bracket together with their power, because most wrong options differ only in these.",
  cardBlurb:
    "The general term, coefficients and constant terms, unknown numbers from a coefficient, products of expansions, and sums of coefficients.",
  subtopicOrder: [
    "kem-bt-term",
    "kem-bt-unknown",
    "kem-bt-sums",
  ],
};
