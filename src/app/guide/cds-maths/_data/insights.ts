/**
 * This subject's weightage numbers in the shared shape (lib/guide/trendsInsights),
 * read by the trends page's Key numbers box AND its share image, so the two can
 * never disagree. Every number comes from the generated chapter x sitting matrix.
 */
import { perPaperInsightInput } from "@/lib/guide/trendsInsights";
import { OVERVIEW } from "./cds-maths";
import { CHAPTER_MATRIX, PAPERS } from "./matrix.generated";
import { WINDOWS } from "./trends";

const windowById = (id: (typeof WINDOWS)[number]["id"]) => WINDOWS.find((w) => w.id === id)!;

export const INSIGHTS = perPaperInsightInput({
  exam: "CDS",
  subject: "Maths",
  rows: CHAPTER_MATRIX,
  years: PAPERS.map((p) => p.year),
  questions: CHAPTER_MATRIX.reduce((s, r) => s + r.total, 0),
  early: windowById("early"),
  recent: windowById("recent"),
});

/** Questions in one paper, the unit every rate is scaled to. */
export const PAPER_QUESTIONS = OVERVIEW.paper.questions;
