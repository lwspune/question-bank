import type { ChapterNote } from "@/app/notes/_types";

export const CHSL_INTEREST_CHAPTER: ChapterNote = {
  chapterName: "Simple and Compound Interest",
  title: "Simple and Compound Interest: SSC CHSL Maths",
  intro:
    "Simple and Compound Interest has 35 questions in the SSC CHSL Tier I bank, 26 of them from the 2025 shifts, and at least one came up in 22 of the 24 shifts. " +
    "Twenty-two are EASY and thirteen MODERATE, with none HARD, so the mark goes to whoever is quickest: Tier I gives you about 36 seconds a question. " +
    "Compound interest is the newer half. Every one of its twelve questions is from the 2025 shifts, so do not skip it because the 2024 shifts did not ask it." +
    "One idea carries simple interest: rate times years is the interest as a percent of the sum. One idea carries compound interest: the sum is multiplied by the same factor every year. Each fast route here is one of those two ideas with the arithmetic cut short, and each says where it stops working.",
  cardBlurb:
    "SI = PRT/100, finding the rate or time, present worth, sums that become n times, changing and split rates, the compound factor, half-yearly growth, year-by-year interest and CI minus SI.",
  subtopicOrder: ["chsl-in-simple", "chsl-in-fraction", "chsl-in-compound"],
};
