import type { ChapterNote } from "@/app/notes/_types";

export const RRU_AVERAGES_CHAPTER: ChapterNote = {
  chapterName: "Averages",
  title: "Averages: RRB NTPC Undergraduate Maths",
  intro:
    "Averages has 42 questions in the RRB NTPC Undergraduate bank, and 41 of them are EASY. They come from 26 of the 32 CBT 1 shifts held in May and June 2026. " +
    "CBT 1 gives about 54 seconds a question and takes a third of a mark for each wrong answer, so marks here are lost to a slip in a long sum, not to a hard idea. " +
    "The habit that pays is to turn every average into a total at once, and then to work with differences from the average instead of adding long lists. " +
    "The later pages lean on that first step, so read them in order.",
  cardBlurb:
    "Average, total and count, missing values, numbers in equal steps, members joining and leaving, wrong entries, combined and weighted averages, and group sizes by alligation.",
  subtopicOrder: ["rru-av-sum", "rru-av-change", "rru-av-weighted"],
};
