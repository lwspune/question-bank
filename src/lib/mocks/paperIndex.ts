/**
 * The "Read past papers with answers" section of a mock hub (2026-11-29).
 *
 * A hub (/mock/exam/<exam>) showed a crawler 49-189 words: the first tab's
 * five tests and a "Show all". Every past paper already has a reading page
 * (/mock/<slug>/paper, 3,000-9,000 words), but nothing on the hub linked to
 * them. This lists them all, one line per sitting under its year, plus how
 * the exam is marked, derived from the mock rows so it stays right on every
 * hub without hand-written copy.
 *
 * Owner, 2026-11-29, after the first sheet: one line per sitting ("19 May
 * Shift II: Mathematics · Physics & Chemistry"), the year only in its heading,
 * the newest two years open and the rest folded.
 *
 * Pure: no React, no DB. Spec: tests/mock-paper-index.test.ts.
 */
import { groupMocksForType } from "./catalogue";
import { displayMockTitle, shortMockTitle } from "./hub";
import { isReadablePaper, paperPageHref } from "./paperPage";
import type { MockListItem } from "./query";

export type IndexPaper = {
  href: string;
  /** What the link shows: the subject, or the whole title when it has one part. */
  label: string;
  /** The paper's whole name, for screen readers and as the link's title. */
  fullLabel: string;
};

export type PaperIndex = {
  years: { year: number; sittings: { label: string; papers: IndexPaper[] }[] }[];
  /** One line per marking scheme the newest year uses, e.g. Maths and GAT. */
  marking: string[];
};

/** How many years show open; the rest fold under "Older papers" (owner, 2026-11-29). */
export const OPEN_YEARS = 2;

export function splitRecentYears<T>(years: T[]): { recent: T[]; older: T[] } {
  return { recent: years.slice(0, OPEN_YEARS), older: years.slice(OPEN_YEARS) };
}

const num = (n: number) => String(Math.round(n * 100) / 100);

/** "120 questions in 150 minutes, +2.5 for a right answer, -0.83 for a wrong one", or null without numbers. */
export function markingLine(m: MockListItem): string | null {
  const { correct, wrong, blank } = m.marking ?? {};
  if (typeof correct !== "number" || typeof wrong !== "number") return null;
  const lost = wrong === 0 ? "nothing lost for a wrong one" : `-${num(Math.abs(wrong))} for a wrong one`;
  const left = typeof blank === "number" && blank !== 0 ? `, +${num(blank)} for a blank` : "";
  return `${m.totalQuestions} questions in ${Math.round(m.durationSecs / 60)} minutes, +${num(correct)} for a right answer, ${lost}${left}`;
}

const ROMAN_ONLY = /^(I|II|III|IV)$/;

/**
 * A short title ("2026 (19 May Shift II) · Paper I · Mathematics") split into
 * its sitting ("19 May Shift II") and its paper ("Mathematics"). A one-part
 * title ("Tier I, 12 Sep 2025, Shift 1") is both.
 */
function splitTitle(short: string, year: number, examName: string): { sitting: string; paper: string; kind: string } {
  const [first, ...rest] = short.split(" · ");
  if (rest.length === 0) {
    // "Tier I, 12 Sep 2025, Shift 1" (SSC, RRB): the day is the sitting, the shift the paper.
    const parts = first.split(", ");
    const shift = parts[parts.length - 1];
    if (parts.length >= 2 && /^Shift \w+$/.test(shift)) {
      const day = parts[parts.length - 2].replace(new RegExp(`\\s*${year}$`), "").trim();
      return { sitting: day, paper: shift, kind: shift };
    }
    return { sitting: first, paper: first, kind: first };
  }
  const bare = first.replace(new RegExp(`^${year}\\s*`), "").replace(/^\((.*)\)$/, "$1").trim();
  const sitting = !bare ? examName : ROMAN_ONLY.test(bare) ? `${examName} ${bare}` : bare;
  const kind = rest.join(" · ");
  return { sitting, kind, paper: kind.replace(/^Paper [IVX]+ · /, "") };
}

export function buildPaperIndex(mocks: MockListItem[], examName: string): PaperIndex {
  // The catalogue's own past-paper order: newest year, then newest sitting, Paper I before II.
  const groups = groupMocksForType(
    "past-papers",
    mocks.filter((m) => isReadablePaper(m) && m.pyqYear !== null)
  );

  const years = groups.map((g) => {
    const year = Number(g.key);
    const sittings: { label: string; papers: (IndexPaper & { kind: string })[] }[] = [];
    for (const m of g.items) {
      const { sitting, paper, kind } = splitTitle(shortMockTitle(m.title, examName), year, examName);
      let row = sittings.find((s) => s.label === sitting);
      if (!row) sittings.push((row = { label: sitting, papers: [] }));
      row.papers.push({ href: paperPageHref(m.slug), label: paper, fullLabel: displayMockTitle(m.title), kind });
    }
    return {
      year,
      sittings: sittings.map((s) => {
        // Two papers of one sitting with the same subject keep their paper numbers.
        const clash = new Set(s.papers.map((p) => p.label)).size < s.papers.length;
        return { label: s.label, papers: s.papers.map(({ kind, ...p }) => (clash ? { ...p, label: kind } : p)) };
      }),
    };
  });

  // The newest year's schemes, one line each; a subject name only when there are several.
  const schemes = new Map<string, string>();
  for (const m of groups[0]?.items ?? []) {
    const line = markingLine(m);
    if (line && !schemes.has(line)) {
      const { paper, sitting } = splitTitle(shortMockTitle(m.title, examName), Number(groups[0].key), examName);
      schemes.set(line, paper === sitting ? "" : paper);
    }
  }
  const marking = [...schemes].map(([line, kind]) => (schemes.size > 1 && kind ? `${kind}: ${line}` : line));

  return { years, marking };
}
