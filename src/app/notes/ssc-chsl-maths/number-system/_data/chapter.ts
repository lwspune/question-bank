import type { ChapterNote } from "@/app/notes/_types";

export const CHSL_NUMBER_SYSTEM_CHAPTER: ChapterNote = {
  chapterName: "Number System",
  title: "Number System: SSC CHSL Maths",
  intro:
    "Number System has 24 questions in the SSC CHSL Tier I bank: 13 from the 2024 shifts and 11 from the 2025 shifts. " +
    "Twenty are EASY, four MODERATE and none HARD. " +
    "The two years ask different things. Twelve of the 13 questions from the 2024 shifts test divisibility, multiples or remainders: a missing digit, a test for 11, a remainder by a smaller divisor. Eight of the 11 questions from the 2025 shifts instead ask what kind of number something is, and each needs a single fact. " +
    "With about 36 seconds a question, none of these should be solved by long division: a digit test, a prime factorisation or a swap of a number for its remainder does the job in a line.",
  cardBlurb:
    "Natural, whole, rational, irrational and real numbers, terminating decimals, digit tests for 3, 9 and 11, missing digits, place value, remainders, counting multiples and squares, and divisor counts.",
  subtopicOrder: ["chsl-ns-types", "chsl-ns-tests", "chsl-ns-division"],
};
