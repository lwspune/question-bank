/**
 * The chapter page's year buttons: All years · Last 5 years · Last 3 years,
 * then More, which opens one button per year, newest first (owner,
 * 2026-12-06; until then the fourth button was the latest year alone). On
 * 2026-12-04, 86 of the 237 signed-in students on /browse used its year
 * filter, the most used there, nearly all for the latest papers (last 5: 36,
 * the latest year: 23, last 3: 19).
 *
 * "Last N" counts the years given, newest first (lib/questions/selectRecentYears).
 * The chapter page gives its chapter's first to latest year (yearsBetween), so
 * "Last 3 years" is the last three calendar years of that chapter, and More
 * lists every year between, a year with no question included (it opens to
 * "No questions from these years yet"). A range that would show the same as
 * All is left out; with one year or none there is nothing to choose. `from` /
 * `to` feed get_chapter_topic_page's p_year_from / p_year_to (migration 0312).
 *
 * Pure. Spec: tests/pyqs-personal.test.ts.
 */
import { selectRecentYears } from "@/lib/questions/selectRecentYears";

export type YearChoiceKey = "all" | "last5" | "last3" | `y${number}`;
export type YearChoice = { key: YearChoiceKey; label: string; from: number | null; to: number | null };

export function yearChoices(years: readonly number[]): { ranges: YearChoice[]; more: YearChoice[] } {
  const recent = selectRecentYears([...years], Number.MAX_SAFE_INTEGER);
  if (recent.length < 2) return { ranges: [], more: [] };
  const ranges: YearChoice[] = [{ key: "all", label: "All years", from: null, to: null }];
  if (recent.length > 5) ranges.push({ key: "last5", label: "Last 5 years", from: recent[4], to: null });
  if (recent.length > 3) ranges.push({ key: "last3", label: "Last 3 years", from: recent[2], to: null });
  const more = recent.map((y): YearChoice => ({ key: `y${y}`, label: String(y), from: y, to: y }));
  return { ranges, more };
}

/**
 * A chapter's years, its first to its latest (the landing table's profile).
 * Every year between, gap or not: "Last 3 years" then means the last three
 * calendar years of the chapter, and the latest year always holds a question.
 */
export function yearsBetween(min: number | null, max: number | null): number[] {
  if (min === null || max === null || min > max) return [];
  return Array.from({ length: max - min + 1 }, (_, i) => min + i);
}
