/**
 * The "Read the past papers with answers" section of a mock hub (2026-11-29).
 *
 * A hub (/mock/exam/<exam>) showed a crawler 49-189 words: the first tab's
 * five tests and a "Show all". Every past paper already has a reading page
 * (/mock/<slug>/paper, 3,000-9,000 words), but nothing on the hub linked to
 * them. This lists them all by year, plus how the exam is marked, derived
 * from the mock rows so it stays right on every hub without hand-written copy.
 *
 * Pure: no React, no DB. Spec: tests/mock-paper-index.test.ts.
 */
import { groupMocksForType } from "./catalogue";
import { shortMockTitle } from "./hub";
import { isReadablePaper, paperPageHref } from "./paperPage";
import type { MockListItem } from "./query";

export type PaperIndex = {
  years: { year: number; papers: { href: string; label: string }[] }[];
  /** One line per marking scheme the newest year uses, e.g. Maths and GAT. */
  marking: string[];
};

const num = (n: number) => String(Math.round(n * 100) / 100);

/** "120 questions in 150 minutes, +2.5 for a right answer, -0.83 for a wrong one", or null without numbers. */
export function markingLine(m: MockListItem): string | null {
  const { correct, wrong } = m.marking ?? {};
  if (typeof correct !== "number" || typeof wrong !== "number") return null;
  const lost = wrong === 0 ? "nothing lost for a wrong one" : `-${num(Math.abs(wrong))} for a wrong one`;
  return `${m.totalQuestions} questions in ${Math.round(m.durationSecs / 60)} minutes, +${num(correct)} for a right answer, ${lost}`;
}

/** How many years show open; the rest fold under "Older papers" (owner, 2026-11-29). */
export const OPEN_YEARS = 2;

export function splitRecentYears<T>(years: T[]): { recent: T[]; older: T[] } {
  return { recent: years.slice(0, OPEN_YEARS), older: years.slice(OPEN_YEARS) };
}

/** The label minus its first part (the sitting), e.g. "Paper I · Mathematics". */
function paperKind(label: string): string {
  return label.split(" · ").slice(1).join(" · ");
}

export function buildPaperIndex(mocks: MockListItem[], examName: string): PaperIndex {
  // The catalogue's own past-paper order: newest year, then newest sitting, Paper I before II.
  const groups = groupMocksForType(
    "past-papers",
    mocks.filter((m) => isReadablePaper(m) && m.pyqYear !== null)
  );
  const years = groups.map((g) => ({
    year: Number(g.key),
    papers: g.items.map((m) => ({ href: paperPageHref(m.slug), label: shortMockTitle(m.title, examName) })),
  }));

  // The newest year's schemes, one line each; a kind name only when there are several.
  const schemes = new Map<string, string>();
  for (const m of groups[0]?.items ?? []) {
    const line = markingLine(m);
    if (line && !schemes.has(line)) schemes.set(line, paperKind(shortMockTitle(m.title, examName)));
  }
  const marking = [...schemes].map(([line, kind]) => (schemes.size > 1 && kind ? `${kind}: ${line}` : line));

  return { years, marking };
}
