/**
 * The numbers on a trends report's share image (2026-11-29): its heaviest
 * chapters as questions per paper in the recent window, for Telegram posts and
 * video thumbnails. Read from the same InsightInput as the page's Key numbers
 * box, so the image cannot disagree with the page.
 *
 * Pure; spec tests/weightage-card.test.ts.
 */
import type { InsightInput } from "@/lib/guide/trendsInsights";

export type WeightageCardRow = {
  chapter: string;
  /** Questions per paper, one decimal, as printed. */
  value: string;
  /** Bar length, 0..1 of the heaviest row. */
  fraction: number;
};

export type WeightageCard = {
  kicker: string;
  headline: string;
  rows: WeightageCardRow[];
  foot: string;
};

export function weightageCard(input: InsightInput, paperQuestions: number, n = 5): WeightageCard {
  const top = input.chapters
    .filter((c) => c.recent > 0)
    .sort((a, b) => b.recent - a.recent || a.chapter.localeCompare(b.chapter))
    .slice(0, n);
  const max = top[0]?.recent ?? 1;
  const rows = top.map((c) => ({
    chapter: c.chapter,
    value: c.recent.toFixed(1),
    fraction: Math.round((c.recent / max) * 1000) / 1000,
  }));
  // Sum the printed values, so the bars add up to the headline.
  const tenths = rows.reduce((s, r) => s + Math.round(Number(r.value) * 10), 0);
  return {
    kicker: `${input.exam} ${input.subject} · ${input.recent}`,
    headline: `${rows.length} chapters gave ${(tenths / 10).toFixed(1)} of every ${paperQuestions} questions`,
    rows,
    foot: `Questions per paper in ${input.recent}, counted from ${input.questions.toLocaleString("en-IN")} past questions`,
  };
}
