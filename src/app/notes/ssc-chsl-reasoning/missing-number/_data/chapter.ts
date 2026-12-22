import type { ChapterNote } from "@/app/notes/_types";

export const CHSL_MISSING_NUMBER_CHAPTER: ChapterNote = {
  chapterName: "Missing Number",
  title: "Missing Number: SSC CHSL Reasoning",
  intro:
    "Missing Number has 11 questions in the SSC CHSL Tier I bank, all from the 2025 shifts, and none of them is HARD: five are EASY and six MODERATE. " +
    "Each shows a few lines of numbers, or three small boxes, joined by one hidden rule, and asks for the number behind the question mark. " +
    "In every one of these questions the rule was a multiplication: the product itself, the product doubled, or the product with a small number added or taken away. " +
    "Tier I gives about 36 seconds a question, which is plenty here if you find the rule on one full line, prove it on a second, and only then touch the gap.",
  cardBlurb:
    "Products of a row or column, multipliers, a fixed number added or taken away, and rules inside 2 by 2 boxes.",
  subtopicOrder: ["chsl-rmn-grids"],
};
