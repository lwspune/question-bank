import type { ChapterNote } from "@/app/notes/_types";

export const KCP_UM_CHAPTER: ChapterNote = {
  chapterName: "Units and Measurements",
  title: "Units and Measurements: KCET Physics",
  intro:
    "Units and Measurements has 5 past-year questions in KCET Physics, one from each year from 2022 to 2026: 3 EASY and 2 MODERATE. " +
    "Three of them are about dimensions, and two are about measuring a length. " +
    "You do not need to memorise a long list of dimensional formulas. " +
    "Learn force, energy and charge well, and build the others from a formula you know. " +
    "For instruments, one idea is enough: the smallest division decides how fine a reading can be.",
  cardBlurb:
    "Accuracy and precision, least count of a vernier scale, dimensional formulas, and what dimensional analysis can and cannot do.",
  subtopicOrder: [
    "kcp-um-measure",
    "kcp-um-dimensions",
  ],
};
