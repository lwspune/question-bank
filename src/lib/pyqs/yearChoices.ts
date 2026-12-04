/**
 * The chapter page's year buttons (2026-12-04): All years · Last 5 years ·
 * Last 3 years · the latest year. On 2026-12-04, 86 of the 237 signed-in
 * students on /browse used its year filter, the most used there, nearly all
 * for the latest papers (last 5: 36, the latest year: 23, last 3: 19).
 *
 * "Last N" counts the years given, newest first (lib/questions/selectRecentYears).
 * The chapter page gives its chapter's first to latest year (yearsBetween), so
 * "Last 3 years" is the last three calendar years of that chapter. A choice
 * that would show the same as All is left out; with one year or none
 * there is nothing to choose. `from` / `to` feed get_chapter_topic_page's
 * p_year_from / p_year_to (migration 0312).
 *
 * Pure. Spec: tests/pyqs-personal.test.ts.
 */
import { selectRecentYears } from "@/lib/questions/selectRecentYears";

export type YearChoiceKey = "all" | "last5" | "last3" | "latest";
export type YearChoice = { key: YearChoiceKey; label: string; from: number | null; to: number | null };

export function yearChoices(years: readonly number[]): YearChoice[] {
  const recent = selectRecentYears([...years], Number.MAX_SAFE_INTEGER);
  if (recent.length < 2) return [];
  const out: YearChoice[] = [{ key: "all", label: "All years", from: null, to: null }];
  if (recent.length > 5) out.push({ key: "last5", label: "Last 5 years", from: recent[4], to: null });
  if (recent.length > 3) out.push({ key: "last3", label: "Last 3 years", from: recent[2], to: null });
  out.push({ key: "latest", label: String(recent[0]), from: recent[0], to: recent[0] });
  return out;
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
