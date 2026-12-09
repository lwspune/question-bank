/**
 * The pure core of the AP EAPCET lane. Spec: tests/ap-eapcet-lib.test.ts.
 *
 * An AP EAPCET paper is one shift's master paper: 160 single-correct MCQs numbered 1-160 straight
 * through the sections (config.ts SECTIONS), each printed in English and then Telugu. The English
 * row is canonical; the Telugu rides as a translation (migration 0339). The key is the option APSCHE
 * ticked green in the master paper (its preliminary key: no final key was posted), checked against
 * a blind solve; a wrong tick is overridden with a `defect` notice, which also makes it grace.
 */
import { planPaper, type Plan, type UceedKey, type UceedQuestion } from "../uceed/lib";
import { CATALOG, EXAM_NAMES, PAPERS, SECTIONS, type Stream } from "./config";

type Letter = "A" | "B" | "C" | "D";
const LETTERS: Letter[] = ["A", "B", "C", "D"];

/**
 * One transcribed question. `te`: the Telugu print; `options[i]` is null where the option is
 * printed once (a number, a formula, a name in Latin letters). `teMissing`: why a question has
 * no Telugu (the paper printed it in English only). `override`: the letter we key instead of
 * APSCHE's tick, always with a `defect` that names the tick.
 */
export type ApQuestion = UceedQuestion & {
  te?: { text: string; options: (string | null)[] };
  teMissing?: string;
  /**
   * Where figures.py cuts the figure from: the stem picture ("s1", `box` = [left, top, right,
   * bottom] as fractions of it, default the whole picture), or "options" (the four option
   * pictures labelled A-D, for options that are drawings; the options' text is then "A".."D").
   */
  crop?: { from: "s1" | "s2" | "options"; box?: [number, number, number, number]; options?: boolean };
  /** The letter we key instead of APSCHE's tick, always with a `defect` that names the tick. */
  keyOverride?: "A" | "B" | "C" | "D";
};
export type ApPaper = { year: number; questions: ApQuestion[] };

export type ApSitting = {
  paper: string;
  stream: Stream;
  examName: string;
  year: number;
  /** "12 May Shift 1": the card's credit line. */
  pyqNote: string;
  sourceFile: string;
  mockSlug: string;
  mockTitle: string;
};

/** "2026-0512-s1" -> its stream, date and shift. Only the papers APSCHE posted exist. */
export function apSitting(paper: string): ApSitting {
  const p = PAPERS[paper];
  if (!p) throw new Error(`unknown AP EAPCET paper "${paper}" (expected e.g. 2026-0512-s1, listed in config.ts PAPERS)`);
  const year = Number(paper.slice(0, 4));
  const examName = EXAM_NAMES[p.stream];
  const pyqNote = `${p.day} ${p.month} Shift ${p.shift}`;
  const title = `${examName.replace("AP EAPCET ", `AP EAPCET ${year} `)}, ${pyqNote}`;
  return {
    paper,
    stream: p.stream,
    examName,
    year,
    pyqNote,
    sourceFile: title,
    mockSlug: `ap-eapcet-${p.stream}-${year}-05-${p.day}-s${p.shift}`,
    mockTitle: title,
  };
}

/** The subject of question n (1-160) in a stream's paper. */
export function sectionOf(stream: Stream, n: number): string {
  let end = 0;
  for (const s of SECTIONS[stream]) {
    end += s.count;
    if (n >= 1 && n <= end) return s.subject;
  }
  throw new Error(`question ${n} is outside the ${stream} paper`);
}

/** extract.py's manifest (the ticked option 1-4 of each question) as a key. */
export function keyFromManifest(entries: { n: number; correct: number[] }[]): { key: UceedKey; issues: string[] } {
  const issues: string[] = [];
  const answers: UceedKey["answers"] = [];
  for (const e of entries) {
    if (e.correct.length === 1 && e.correct[0] >= 1 && e.correct[0] <= 4) answers.push({ n: e.n, type: "MCQ", value: LETTERS[e.correct[0] - 1] });
    else issues.push(e.correct.length ? `Q${e.n}: ${e.correct.length} options are ticked` : `Q${e.n}: no option is ticked`);
  }
  return { key: { year: 2026, answers }, issues };
}

/**
 * The key with our overrides applied: a question whose tick our solve shows to be wrong carries
 * `keyOverride` (and a `defect` naming the tick, so it is grace in mocks). An override without
 * a defect is refused, as is one that names the tick itself.
 */
export function applyOverrides(key: UceedKey, questions: ApQuestion[]): { key: UceedKey; issues: string[]; changed: string[] } {
  const issues: string[] = [];
  const changed: string[] = [];
  const over = new Map(questions.filter((q) => q.keyOverride).map((q) => [q.n, q]));
  const answers = key.answers.map((a) => {
    const q = over.get(a.n);
    if (!q || a.type !== "MCQ" || !("value" in a)) return a;
    if (!q.defect) issues.push(`Q${a.n}: keyOverride without a defect notice`);
    if (q.keyOverride === a.value) issues.push(`Q${a.n}: keyOverride repeats APSCHE's tick ${a.value}`);
    changed.push(`Q${a.n}: ${a.value} -> ${q.keyOverride}`);
    return { n: a.n, type: "MCQ" as const, value: q.keyOverride!, printed: `APSCHE ticked ${a.value}` };
  });
  return { key: { ...key, answers }, issues, changed };
}

/** A question's Telugu as the translation RPC takes it, or null when it has none. */
export function teluguOf(q: ApQuestion): { text: string; options: { label: Letter; text: string }[] } | null {
  if (!q.te) return null;
  return {
    text: q.te.text,
    options: q.te.options.flatMap((t, i) => (t && t.trim() ? [{ label: LETTERS[i], text: t }] : [])),
  };
}

/**
 * planPaper (the UCEED core, APSCHE as the key's authority) plus AP EAPCET's own rules: 160 MCQs,
 * each in its section's subject and a catalog chapter, each with its Telugu unless `teMissing`
 * says why not.
 */
export function planApPaper(paper: string, transcription: ApPaper, key: UceedKey): Plan {
  const sitting = apSitting(paper);
  const extra: string[] = [];
  for (const q of transcription.questions) {
    if (q.n < 1 || q.n > 160) {
      extra.push(`Q${q.n}: the paper has no question ${q.n}`);
      continue;
    }
    const subject = sectionOf(sitting.stream, q.n);
    const chapters = CATALOG[subject as keyof typeof CATALOG] as readonly string[];
    if (q.subject !== subject) extra.push(`Q${q.n}: subject is ${q.subject}, the section is ${subject}`);
    else if (q.type !== "MCQ") extra.push(`Q${q.n}: AP EAPCET prints only single-correct MCQs, the transcription says ${q.type}`);
    else if (!q.chapter || !chapters.includes(q.chapter)) extra.push(`Q${q.n}: chapter "${q.chapter}" is not an AP EAPCET ${subject} chapter`);
    if (!q.te || !q.te.text.trim()) {
      if (!q.teMissing) extra.push(`Q${q.n}: no Telugu`);
    } else if (q.te.options.length !== 4) extra.push(`Q${q.n}: Telugu options must be 4 (null where the option is printed once)`);
  }
  if (transcription.questions.length !== 160) extra.push(`the paper has 160 questions, the transcription ${transcription.questions.length}`);
  const plan = planPaper(transcription, key, "APSCHE");
  if (!extra.length) return plan;
  const bad = new Set(extra.map((e) => /^Q(\d+)/.exec(e)?.[1]).filter(Boolean).map(Number));
  return { ...plan, rows: plan.rows.filter((r) => !bad.has(r.n)), issues: [...plan.issues, ...extra] };
}
