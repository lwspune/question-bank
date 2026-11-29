/**
 * This subject's weightage numbers in the shared shape (lib/guide/trendsInsights),
 * read by the trends page's Key numbers box AND its share image, so the two can
 * never disagree. Every number comes from the generated chapter x shift matrix.
 */
import { perPaperInsightInput } from "@/lib/guide/trendsInsights";
import { OVERVIEW } from "./mht-cet-chemistry";
import { CHAPTER_MATRIX, MATRIX_META, SHIFT_PAPERS } from "./matrix.generated";

export const INSIGHTS = perPaperInsightInput({
  exam: "MHT-CET",
  subject: "Chemistry",
  rows: CHAPTER_MATRIX,
  years: SHIFT_PAPERS.map((p) => p.year),
  questions: MATRIX_META.questions,
  early: { from: 2023, to: 2024, label: "2023-2024" },
  recent: { from: 2025, to: 2026, label: "2025-2026" },
});

/** Questions in one paper, the unit every rate is scaled to. */
export const PAPER_QUESTIONS = OVERVIEW.paper.questions;
