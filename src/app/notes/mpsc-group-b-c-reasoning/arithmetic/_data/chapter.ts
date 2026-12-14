import type { ChapterNote } from "@/app/notes/_types";

export const MPSCG_ARITHMETIC_CHAPTER: ChapterNote = {
  chapterName: "Arithmetic",
  title: "Arithmetic: MPSC Group B & C Reasoning",
  intro:
    "Arithmetic has 196 questions in the MPSC Group B & C Prelims bank, and 30 of them are percentages. " +
    "The same few moves settle almost all of it: turn a percentage into a multiplier, turn an average back into a total, add rates rather than days, and add a train's own length to whatever it crosses. " +
    "Each page shows those moves on a worked example, the short formula where one is safe, and the slips MPSC's options are built to catch.",
  cardBlurb:
    "Percentages, profit and discount, simple and compound interest, ratio and partnership, averages and ages, time and work, speed and trains, HCF and LCM, simplification, mensuration and counting.",
  subtopicOrder: [
    "mpscg-at-percentages",
    "mpscg-at-profit",
    "mpscg-at-interest",
    "mpscg-at-ratio",
    "mpscg-at-averages",
    "mpscg-at-work",
    "mpscg-at-speed",
    "mpscg-at-numbers",
    "mpscg-at-simplification",
    "mpscg-at-mensuration",
  ],
};
