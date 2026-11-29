/**
 * This subject's weightage numbers in the shared shape (lib/guide/trendsInsights),
 * read by the trends page's Key numbers box AND its share image, so the two can
 * never disagree.
 *
 * Built from the generated grid alone, never from ./jee-mains-chemistry.ts: that file
 * reads the notes registry, and importing it would pull every notes chapter into
 * the share image's function. The comparison windows live here for the same
 * reason; ./jee-mains-chemistry.ts re-exports them.
 */
import { PAPER_Q, windowPerPaper } from "@/lib/guide/jeeTrendsMatrix";
import type { InsightInput } from "@/lib/guide/trendsInsights";
import { CHAPTER_MATRIX, YEARS } from "./matrix.generated";

/** Years in the grid's two comparison windows. */
export const EARLY = { from: 2021, to: 2024, label: "2021–24" } as const;
export const RECENT = { from: 2025, to: 2026, label: "2025–26" } as const;

export const INSIGHTS: InsightInput = {
  exam: "JEE Mains",
  subject: "Chemistry",
  early: EARLY.label,
  recent: RECENT.label,
  questions: CHAPTER_MATRIX.reduce((s, r) => s + r.total, 0),
  firstYear: YEARS[0].year,
  lastYear: YEARS[YEARS.length - 1].year,
  chapters: CHAPTER_MATRIX.map((r) => ({
    chapter: r.chapter,
    early: windowPerPaper(r.counts, YEARS, EARLY.from, EARLY.to),
    recent: windowPerPaper(r.counts, YEARS, RECENT.from, RECENT.to),
  })),
};

/** Questions in one paper, the unit every rate is scaled to. */
export const PAPER_QUESTIONS = PAPER_Q;
