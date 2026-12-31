import type { ChapterNote } from "@/app/notes/_types";

export const BITM_BT_CHAPTER: ChapterNote = {
  chapterName: "Binomial Theorem",
  title: "Binomial Theorem: BITSAT Maths",
  intro:
    "Binomial Theorem has 8 past-year questions in BITSAT Maths: 2 EASY and 6 MODERATE. " +
    "They ask for one term or coefficient, the number of terms, or a sum of coefficients. " +
    "A smart rewrite often turns a long product into a short one. " +
    "For sums, put a convenient value in place of the variable. " +
    "Keep the general term ready, since most methods start from it.",
  cardBlurb:
    "The general term, coefficients in products, number of terms in conjugate expansions and sums of binomial coefficients.",
  subtopicOrder: [
    "bitm-bt-terms",
    "bitm-bt-sums",
  ],
};
