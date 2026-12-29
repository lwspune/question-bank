import type { ChapterNote } from "@/app/notes/_types";

export const KEM_AD_CHAPTER: ChapterNote = {
  chapterName: "Application of Derivatives",
  title: "Application of Derivatives: KEAM Engineering Maths",
  intro:
    "Application of Derivatives has 58 past-year questions in KEAM Engineering Maths, from 2024 to 2026: 42 EASY, 15 MODERATE and 1 HARD. " +
    "Nearly everything comes from one sign: where the derivative is positive the function rises, and where it is negative the function falls. " +
    "So factorise the derivative fully before you decide anything, and mark its zeros on a line. " +
    "A good number of the least and greatest value questions need no calculus at all, because a square or a modulus already shows the answer. " +
    "In rate questions, write the formula that links the quantities first and put the numbers in only after differentiating.",
  cardBlurb:
    "Increasing and decreasing functions, maxima and minima, constants from an extreme point, optimisation, related rates, velocity and the mean value theorem.",
  subtopicOrder: [
    "kem-ad-monotonic",
    "kem-ad-extrema",
    "kem-ad-rates",
  ],
};
