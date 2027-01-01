/**
 * Chapter-wise strength for a checked answer sheet. PURE, and the ONE copy for
 * both kinds of report: a student's own sheet (grading:preview, the report
 * page) and a written test from nda-tracker (grading:offline).
 * Spec: tests/answer-sheets-chapters.test.ts.
 *
 * matchChapters gives each question of a teacher's test the chapter of the bank
 * question it is: a teacher's test is very often a board paper the bank already
 * holds, with a chapter on every question. The sitting is the one whose
 * questions match the most by number AND words; a question that sitting lacks is
 * looked for by its words across the subject; a question found nowhere has no
 * chapter (it shows as "Other"). A paper from /question-papers needs none of
 * this: its items ARE bank questions.
 *
 * chapterStrength rolls one sheet's marks up per chapter for the bar graph. It
 * counts what the total counts: in an "attempt any N" group, the N best answers,
 * and when fewer than N were answered, the shortfall falls on unattempted
 * questions of the group in printed order; an extra answer marked not_counted
 * is left out. nda-tracker's src/lib/writtenTests/chapters.js applies the same
 * rule to the published marks (a teacher may have changed them, so it must
 * count again there): change both together.
 */
import type { PaperItemRow } from "@/lib/questionPapers/listing";

export type BankRow = { sitting: string; number: string; text: string; chapter: string };

export type ChapterMatch = {
  sitting: string | null;
  chapters: Record<string, string | null>;
  unmatched: string[];
};

/** `questions`: how many questions the bar counts, so one question is not read as a whole chapter. */
export type StrengthRow = { chapter: string; awarded: number; max: number; pct: number; questions: number };

/** What a report shows. `leftOut`: marks on blank questions the bars could not place (0 when they come to the whole paper). */
export type SheetChapters = { rows: StrengthRow[]; leftOut: number };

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

/** Chapters a person wrote into chapters.json for questions the bank does not hold survive a new match. */
export function keepHandTags(m: ChapterMatch, before: Record<string, string | null>): ChapterMatch {
  const chapters = Object.fromEntries(Object.entries(m.chapters).map(([n, ch]) => [n, ch ?? before[n] ?? null]));
  return { ...m, chapters, unmatched: m.unmatched.filter((n) => !chapters[n]) };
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

  const by = new Map<string, { awarded: number; max: number; questions: number }>();
  for (const q of scheme.questions) {
    if (!counted.has(q.number)) continue;
    const ch = chapters[q.number] || OTHER;
    const g = grade.get(q.number);
    const row = by.get(ch) ?? { awarded: 0, max: 0, questions: 0 };
    row.awarded += g?.outcome === "scored" ? (g.awarded ?? 0) : 0;
    row.max += q.marks;
    row.questions += 1;
    by.set(ch, row);
  }
  return sorted([...by.entries()].map(([chapter, r]) => ({ chapter, awarded: r.awarded, max: r.max, pct: pctOf(r.awarded, r.max), questions: r.questions })));
}

type Choice = { numbers: string[]; attempt: number };
type Section = { key: string; note: string };

/**
 * The choices a stored paper offers, by item position: each OR, and the "attempt
 * any N" its section notes print (lib/questionPapers: mhPattern, upManifest).
 * Only the plain wordings are read; the caller checks the result against the
 * paper's total, so a wording missed here is caught, never guessed.
 */
function paperChoices(items: PaperItemRow[], sections: Section[]): Choice[] {
  const out: Choice[] = [];
  const ors = new Map<number, number[]>();
  for (const it of items) {
    if (it.alternativeTo === null) continue;
    ors.set(it.alternativeTo, [...(ors.get(it.alternativeTo) ?? [it.alternativeTo]), it.position]);
  }
  for (const sides of ors.values()) out.push({ numbers: sides.map(String), attempt: 1 });

  const add = (group: PaperItemRow[], attempt: number) => {
    if (group.length > 0) out.push({ numbers: group.map((i) => String(i.position)), attempt });
  };
  for (const sec of sections) {
    const mine = items.filter((i) => i.section === sec.key);
    const clauses = (sec.note ?? "").split(";").map((c) => c.trim()).filter(Boolean);
    const compulsory = clauses.flatMap((c) => /^Q\.(.+) is compulsory$/i.exec(c)?.[1] ?? []);
    for (const c of clauses) {
      const range = /any (\d+) of Q\.(.+?) to Q\.(.+)$/i.exec(c);
      const parts = /^Q\.(.+?): attempt any (\d+) of \d+ parts$/i.exec(c);
      const whole = /· (?:attempt any (\d+)|answer one)$/i.exec(c);
      if (range) {
        const from = mine.findIndex((i) => i.printedNumber === range[2]);
        const to = mine.findLastIndex((i) => i.printedNumber === range[3]);
        const group = from < 0 ? [] : mine.slice(from, to + 1);
        const must = group.filter((i) => compulsory.includes(i.printedNumber));
        add(group.filter((i) => !must.includes(i)), Number(range[1]) - must.length);
      } else if (parts) {
        add(mine.filter((i) => i.printedNumber.startsWith(parts[1]) && !/^\d/.test(i.printedNumber.slice(parts[1].length))), Number(parts[2]));
      } else if (whole && clauses.length === 1) {
        add(mine, Number(whole[1] ?? 1));
      }
    }
  }
  return out;
}

/**
 * Chapter-wise strength of a sheet written for a stored paper. Keyed by
 * position: two sides of an OR share one printed number. When the counted marks
 * do not come to the paper's own total (a choice printed in words we do not
 * read), only the answered questions are counted and `leftOut` says how many
 * marks that leaves out.
 */
export function paperChapterStrength(input: {
  items: PaperItemRow[];
  sections: Section[];
  totalMarks: number;
  grades: { position: number; outcome: string; awarded: number | null }[];
  chapterOf: (questionId: string) => string | null;
}): SheetChapters {
  const gradable = input.items.filter((i) => (i.partOf ?? null) === null && i.marks !== null).sort((a, b) => a.position - b.position);
  const grades = input.grades.map((g) => ({ label: String(g.position), outcome: g.outcome, awarded: g.awarded }));
  const chapters = Object.fromEntries(gradable.map((i) => [String(i.position), input.chapterOf(i.questionId)]));
  const count = (items: PaperItemRow[], choices: Choice[]) =>
    chapterStrength({ questions: items.map((i) => ({ number: String(i.position), marks: i.marks! })), choices }, grades, chapters);
  const sum = (rows: StrengthRow[], key: "awarded" | "max") => rows.reduce((t, r) => t + r[key], 0);

  const rows = count(gradable, paperChoices(gradable, input.sections));
  if (rows.length === 0) return { rows, leftOut: 0 };
  const total = grades.reduce((t, g) => t + (g.outcome === "scored" ? (g.awarded ?? 0) : 0), 0);
  if (sum(rows, "max") === input.totalMarks && sum(rows, "awarded") === total) return { rows, leftOut: 0 };

  const scored = new Set(grades.filter((g) => g.outcome === "scored").map((g) => g.label));
  const answered = count(gradable.filter((i) => scored.has(String(i.position))), []);
  return { rows: answered, leftOut: Math.max(0, input.totalMarks - sum(answered, "max")) };
}
