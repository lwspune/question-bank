import type { ChapterNote } from "@/app/notes/_types";

export const BT_MA_PR_CHAPTER: ChapterNote = {
  chapterName: "Probability",
  title: "Probability: Bihar Board Class 10 Maths",
  intro:
    "Probability has 20 questions in this bank, all from Bihar Board Class 10 Maths papers of 2024 to 2026. " +
    "Eighteen are one-mark MCQs from Section A, where you answer any half of the printed MCQs, so these are quick, safe marks. " +
    "The other two are Section B short answers: a sum on two dice (2024) and a 53rd Sunday in an ordinary year (2026). " +
    "The board repeats ideas: an impossible event came in 2024 and 2026, a number that cannot be a probability in 2024 and 2026, and 1 minus P(E) in all three years. " +
    "For every question, list the outcomes, count the ones you want, and write the fraction in its lowest terms, since the options are printed that way.",
  cardBlurb:
    "How to count outcomes for one die, two dice, two coins and a number picked from a list, why every probability lies from 0 to 1, and how sure, impossible and complementary events work.",
  subtopicOrder: [
    "btm-pr-elementary",
    "btm-pr-certain",
    "btm-pr-dice",
    "btm-pr-collection",
  ],
};
