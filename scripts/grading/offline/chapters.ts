/**
 * Chapter-wise strength for a graded written test (2026-12-28).
 *
 * matchChapters gives each scheme question the chapter of the bank question it
 * is: a teacher's test is very often a board paper the bank already holds, with
 * a chapter on every question. The sitting is the one whose questions match the
 * most scheme questions by number AND words; a question that sitting lacks is
 * looked for by its words across the subject; a question found nowhere has no
 * chapter (it shows as "Other").
 *
 * chapterStrength rolls one sheet's marks up per chapter for the bar graph. It
 * counts what the total counts: in an "attempt any N" group, the N best answers,
 * and when fewer than N were answered, the shortfall falls on unattempted
 * questions of the group in printed order; an extra answer marked not_counted
 * is left out. nda-tracker's src/lib/writtenTests/chapters.js applies the same
 * rule to the published marks: change both together.
 */

export type BankRow = { sitting: string; number: string; text: string; chapter: string };

export type ChapterMatch = {
  sitting: string | null;
  chapters: Record<string, string | null>;
  unmatched: string[];
};

export type StrengthRow = { chapter: string; awarded: number; max: number; pct: number };

const OTHER = "Other";
const SAME_WORDS = 0.6;
const STOP = new Set(
  "the and are for with which what that this from into its was were has have had give reason reasons complete chain explain name write state answer following given correct statement statements identify".split(" "),
);

/** "1 (A)(1)", "Q1(A)(1)" and "Q.1 (A)(1)" all read "1(a)(1)". */
export function normalizeNumber(n: string): string {
  return n.toLowerCase().replace(/^\s*q\.?\s*/, "").replace(/[\s.]/g, "");
}

function words(s: string): Set<string> {
  return new Set((s.toLowerCase().match(/[a-z0-9]+/g) ?? []).filter((w) => w.length >= 3 && !STOP.has(w)));
}

/** Share of the shorter text's words the other text also has. */
function overlap(a: Set<string>, b: Set<string>): number {
  const n = Math.min(a.size, b.size);
  if (n === 0) return 0;
  let shared = 0;
  for (const w of a) if (b.has(w)) shared++;
  return shared / n;
}

export function matchChapters(scheme: { number: string; question: string }[], bank: BankRow[]): ChapterMatch {
  const rows = bank.map((r) => ({ ...r, key: normalizeNumber(r.number), words: words(r.text) }));
  const qs = scheme.map((q) => ({ ...q, key: normalizeNumber(q.number), words: words(q.question) }));

  const score = new Map<string, number>();
  for (const q of qs) {
    for (const r of rows) {
      if (r.key === q.key && overlap(q.words, r.words) >= SAME_WORDS) score.set(r.sitting, (score.get(r.sitting) ?? 0) + 1);
    }
  }
  const sitting = [...score.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;

  const chapters: Record<string, string | null> = {};
  const unmatched: string[] = [];
  for (const q of qs) {
    const same = rows.find((r) => r.sitting === sitting && r.key === q.key && overlap(q.words, r.words) >= SAME_WORDS);
    let chapter = same?.chapter ?? null;
    if (!chapter) {
      let best = 0;
      for (const r of rows) {
        const o = overlap(q.words, r.words);
        if (o >= SAME_WORDS && o > best) {
          best = o;
          chapter = r.chapter;
        }
      }
    }
    chapters[q.number] = chapter;
    if (!chapter) unmatched.push(q.number);
  }
  return { sitting, chapters, unmatched };
}

type Grade = { label: string; outcome: string; awarded: number | null };

function sorted<T extends { chapter: string; pct: number }>(rows: T[]): T[] {
  const order = new Map(rows.map((r, i) => [r.chapter, i]));
  return [...rows].sort((a, b) => {
    if ((a.chapter === OTHER) !== (b.chapter === OTHER)) return a.chapter === OTHER ? 1 : -1;
    return a.pct - b.pct || order.get(a.chapter)! - order.get(b.chapter)!;
  });
}

const pctOf = (awarded: number, max: number) => (max > 0 ? Math.round((100 * awarded) / max) : 0);

export function chapterStrength(
  scheme: { questions: { number: string; marks: number }[]; choices: { numbers: string[]; attempt: number }[] },
  grades: Grade[],
  chapters: Record<string, string | null | undefined>,
): StrengthRow[] {
  if (!Object.values(chapters).some(Boolean)) return [];
  const grade = new Map(grades.map((g) => [g.label, g]));
  const inGroup = new Set(scheme.choices.flatMap((c) => c.numbers));
  const counted = new Set(scheme.questions.filter((q) => !inGroup.has(q.number) && grade.get(q.number)?.outcome !== "not_counted").map((q) => q.number));
  for (const c of scheme.choices) {
    const scored = c.numbers.filter((n) => grade.get(n)?.outcome === "scored");
    const best = [...scored].sort((a, b) => (grade.get(b)!.awarded ?? 0) - (grade.get(a)!.awarded ?? 0)).slice(0, c.attempt);
    best.forEach((n) => counted.add(n));
    const short = c.attempt - best.length;
    c.numbers.filter((n) => grade.get(n)?.outcome === "not_attempted" || !grade.has(n)).slice(0, Math.max(0, short)).forEach((n) => counted.add(n));
  }

  const by = new Map<string, { awarded: number; max: number }>();
  for (const q of scheme.questions) {
    if (!counted.has(q.number)) continue;
    const ch = chapters[q.number] || OTHER;
    const g = grade.get(q.number);
    const row = by.get(ch) ?? { awarded: 0, max: 0 };
    row.awarded += g?.outcome === "scored" ? (g.awarded ?? 0) : 0;
    row.max += q.marks;
    by.set(ch, row);
  }
  return sorted([...by.entries()].map(([chapter, r]) => ({ chapter, awarded: r.awarded, max: r.max, pct: pctOf(r.awarded, r.max) })));
}

/** The class's marks pooled per chapter, with how many students' sheets reached it. */
export function classChapterStrength(sheets: StrengthRow[][]): (StrengthRow & { students: number })[] {
  const by = new Map<string, { awarded: number; max: number; students: number }>();
  for (const rows of sheets) {
    for (const r of rows) {
      const t = by.get(r.chapter) ?? { awarded: 0, max: 0, students: 0 };
      t.awarded += r.awarded;
      t.max += r.max;
      t.students += 1;
      by.set(r.chapter, t);
    }
  }
  return sorted([...by.entries()].map(([chapter, t]) => ({ chapter, awarded: t.awarded, max: t.max, pct: pctOf(t.awarded, t.max), students: t.students })));
}
