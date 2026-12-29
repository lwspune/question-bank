import type { ChapterNote } from "@/app/notes/_types";

export const KCM_SS_CHAPTER: ChapterNote = {
  chapterName: "Sequences and Series",
  title: "Sequences and Series: KCET Maths",
  intro:
    "Sequences and Series has 7 past-year questions in KCET Maths, from 2022 to 2026: 5 EASY and 2 MODERATE. " +
    "The geometric progression is the favourite, and most of those questions need only the powers of r. " +
    "In a GP, going forward by k places multiplies by r to the power k. In an AP, it adds k times d. " +
    "Three terms in AP are best written with the middle one in the centre, as a minus d, a and a plus d. " +
    "Sums of long series have been rare, but know the two sum formulas.",
  cardBlurb:
    "The nth term, ratios of terms and sums in a GP, geometric means, and three terms in AP.",
  subtopicOrder: [
    "kcm-ss-gp",
    "kcm-ss-ap",
  ],
};
