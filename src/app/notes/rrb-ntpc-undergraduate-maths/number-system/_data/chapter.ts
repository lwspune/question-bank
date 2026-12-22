import type { ChapterNote } from "@/app/notes/_types";

export const RRU_NUMBER_SYSTEM_CHAPTER: ChapterNote = {
  chapterName: "Number System",
  title: "Number System: RRB NTPC Undergraduate Maths",
  intro:
    "Number System has 99 questions in the RRB NTPC Undergraduate bank, and every one of the 32 shifts of May and June 2026 asked between two and five of them: 71 EASY, 27 MODERATE and one HARD. " +
    "More than half, 52, are HCF and LCM questions, and fourteen of those are a single template: three numbers in a ratio, their LCM given, their HCF asked. " +
    "Most of the others are divisibility questions, many with a digit hidden. " +
    "Nearly every question here gives way to one prime factorisation or one divisibility test, and that speed matters in a paper that allows about 54 seconds a question and takes a third of a mark for each wrong answer.",
  cardBlurb:
    "Primes and co-primes, divisibility tests, missing digits, the division algorithm, reversed digits, HCF and LCM by prime powers, decimals and ratios, bells and remainders.",
  subtopicOrder: [
    "rru-ns-primes",
    "rru-ns-tests",
    "rru-ns-digits",
    "rru-ns-division",
    "rru-ns-laws",
    "rru-ns-ratio",
    "rru-ns-apply",
  ],
};
