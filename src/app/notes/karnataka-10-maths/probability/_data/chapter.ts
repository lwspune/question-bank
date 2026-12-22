import type { ChapterNote } from "@/app/notes/_types";

export const KT_MA_PR_CHAPTER: ChapterNote = {
  chapterName: "Probability",
  title: "Probability: Karnataka SSLC Maths",
  intro:
    "Probability has 8 questions in this bank, all from Karnataka SSLC Maths papers of 2023 to 2026. " +
    "Every paper set exactly two: a one-mark item on the ends of the scale (the probability of a sure or an impossible event, or of not E), and one written answer of 2 or 3 marks on numbered cards, two dice or a basket of mangoes. " +
    "The one-mark items need only the facts that a probability lies from 0 to 1 and that P(E) and P(not E) add to 1. " +
    "The written answers are won by stating the total number of outcomes, listing the favourable ones in full, and writing each fraction in its lowest terms.",
  cardBlurb:
    "Favourable over total, sure and impossible events and not E, numbered cards and two dice, and drawing from a bag or basket.",
  subtopicOrder: [
    "ktm-pr-sure",
    "ktm-pr-cards",
    "ktm-pr-collection",
  ],
};
