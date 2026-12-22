import type { ChapterNote } from "@/app/notes/_types";

export const RRB_NUMBER_SYSTEM_CHAPTER: ChapterNote = {
  chapterName: "Number System",
  title: "Number System: RRB NTPC Maths",
  intro:
    "Number System has 37 questions in the RRB NTPC Graduate bank, and every one of the 24 shifts of March 2026 asked at least one. " +
    "Twenty-three are EASY, eleven MODERATE and three HARD. " +
    "Almost two thirds of them are about HCF and LCM, and the rest are mostly a missing digit found with a divisibility test. " +
    "CBT 1 gives you about 54 seconds a question and takes a third of a mark for a wrong answer, so the digit tests should cost you seconds, leaving time for the HCF puzzles. " +
    "One habit carries the whole chapter: write the numbers as products of primes, then reason one prime at a time.",
  cardBlurb:
    "Digit tests for 3, 4, 6, 8 and 9, recurring decimals, consecutive odd numbers, prime factors, the HCF and LCM product rule, and HCF and LCM puzzles.",
  subtopicOrder: ["rrb-ns-divisibility", "rrb-ns-factors", "rrb-ns-applications"],
};
