/**
 * The pure core of the WBJEE lane. Spec: tests/wbjee-lib.test.ts.
 *
 * A WBJEE sitting is two booklets: Mathematics (75 questions) and Physics + Chemistry (80), each
 * printed in English and then Bengali. Categories 1 and 2 are single-correct MCQs; category 3
 * is multiple-select (MSQ). The English row is canonical; the Bengali rides as a translation
 * (migration 0343). A paper is planned by the UCEED core (planPaper) with WBJEEB as the key's
 * authority; this file adds WBJEE's own rules: the paper id, the sections, reading one set's
 * column of WBJEEB's final key, our overrides, and the derived key of a year with none.
 */
import { planPaper, type KeyEntry, type Plan, type UceedKey, type UceedQuestion } from "../uceed/lib";
import { AUTHORITY, CATALOG, PAPERS, SECTIONS, type PaperKind } from "./config";

type Letter = "A" | "B" | "C" | "D";
const LETTERS: Letter[] = ["A", "B", "C", "D"];
const DASH = /—| – | -- /;

/**
 * One transcribed question. `bn`: the Bengali print; `options[i]` is null where the option is
 * printed once (a number, a formula). `bnMissing`: why a question has no Bengali. `crop`: where
 * figures.py cuts the figure from (`page` of the booklet, 1-based; `box` = [left, top, right,
 * bottom] as fractions of it). `keyOverride`: our key where WBJEEB's is plainly wrong, always with
 * a `defect` that names WBJEEB's. `answer`: our derived key, for a year WBJEEB published none.
 */
export type WbQuestion = UceedQuestion & {
  bn?: { text: string; options: (string | null)[] };
  bnMissing?: string;
  crop?: { page: number; box: [number, number, number, number] };
  keyOverride?: string | string[];
  answer?: string | string[];
};
export type WbPaper = { year: number; questions: WbQuestion[] };

export type WbSitting = {
  /** "maths" | "pc", the same as `kind`. */
  paper: PaperKind;
  year: number;
  kind: PaperKind;
  /** "Mathematics" | "Physics and Chemistry". */
  label: string;
  total: number;
  sourceFile: string;
  mockSlug: string;
  mockTitle: string;
};

/** "2024-maths" | "2024-pc" -> its year and paper. Only the papers config.ts lists exist. */
export function wbSitting(paper: string): WbSitting {
  const m = /^(\d{4})-(maths|pc)$/.exec(paper);
  if (!m || !PAPERS[paper]) throw new Error(`unknown WBJEE paper "${paper}" (expected e.g. 2024-maths or 2024-pc, listed in config.ts PAPERS)`);
  const year = Number(m[1]);
  const kind = m[2] as PaperKind;
  const label = kind === "maths" ? "Mathematics" : "Physics and Chemistry";
  return {
    paper: kind,
    year,
    kind,
    label,
    total: SECTIONS[kind][SECTIONS[kind].length - 1].to,
    sourceFile: `WBJEE ${year} ${label}`,
    mockSlug: `wbjee-${year}-${kind === "maths" ? "maths" : "physics-chemistry"}`,
    mockTitle: `WBJEE ${year} ${label}`,
  };
}

/** The subject and category of printed question n. */
export function sectionOf(kind: PaperKind, n: number): { subject: string; category: 1 | 2 | 3 } {
  let from = 1;
  for (const s of SECTIONS[kind]) {
    if (n >= from && n <= s.to) return { subject: s.subject, category: s.category };
    from = s.to + 1;
  }
  throw new Error(`question ${n} is outside the WBJEE ${kind} paper`);
}

const kindOf = (paper: string) => (/-(maths|pc)$/.exec(paper)?.[1] ?? "") as PaperKind;
const WITHDRAWN = `${AUTHORITY} withdrew this question in its final key, so every candidate gets its marks.`;

/**
 * One booklet set's column of WBJEEB's final key (keyparse.py: {"1": "C", ..., "66": "AC"}) as a
 * key. "W" = withdrawn (cancelled, every candidate gets the marks). Category 3 is MSQ, its cell
 * the correct set; a second letter on a category 1-2 question is a second accepted answer.
 */
export function keyFromSet(paper: string, column: Record<string, string>): UceedKey {
  const s = wbSitting(paper);
  const answers: KeyEntry[] = [];
  for (let n = 1; n <= s.total; n++) {
    const cell = column[String(n)]?.trim().toUpperCase();
    if (!cell) throw new Error(`the key column must cover Q1-${s.total}; Q${n} is missing`);
    const msq = sectionOf(s.kind, n).category === 3;
    if (cell === "W") {
      answers.push(msq ? { n, type: "MSQ", cancelled: WITHDRAWN } : { n, type: "MCQ", cancelled: WITHDRAWN });
      continue;
    }
    const letters = [...new Set(cell.split(""))];
    if (letters.some((l) => !LETTERS.includes(l as Letter))) throw new Error(`Q${n}: key cell "${cell}" is not A-D`);
    if (msq) answers.push({ n, type: "MSQ", sets: [[...letters].sort()] });
    else if (letters.length === 1) answers.push({ n, type: "MCQ", value: letters[0] });
    else answers.push({ n, type: "MCQ", value: letters[0], also: letters.slice(1) });
  }
  return { year: s.year, answers };
}

const setText = (set: readonly string[]) => [...set].sort().join(", ");

/**
 * The key with our overrides applied: a question whose key our solve shows to be plainly wrong
 * carries `keyOverride` (a letter, or a set on category 3) and a `defect` naming WBJEEB's key,
 * which makes it grace in mocks. An override without a defect, or one that repeats the key, is
 * refused.
 */
export function applyOverrides(key: UceedKey, questions: WbQuestion[]): { key: UceedKey; issues: string[]; changed: string[] } {
  const issues: string[] = [];
  const changed: string[] = [];
  const over = new Map(questions.filter((q) => q.keyOverride !== undefined).map((q) => [q.n, q]));
  const answers = key.answers.map((a): KeyEntry => {
    const q = over.get(a.n);
    if (!q || "cancelled" in a) return a;
    if (a.type === "MCQ" && typeof q.keyOverride === "string") {
      if (!q.defect) issues.push(`Q${a.n}: keyOverride without a defect notice`);
      if (q.keyOverride === a.value) {
        issues.push(`Q${a.n}: keyOverride repeats ${AUTHORITY}'s key ${a.value}`);
        return a;
      }
      changed.push(`Q${a.n}: ${a.value} -> ${q.keyOverride}`);
      return { n: a.n, type: "MCQ", value: q.keyOverride, printed: `${AUTHORITY} keyed ${a.value}` };
    }
    if (a.type === "MSQ" && Array.isArray(q.keyOverride)) {
      if (!q.defect) issues.push(`Q${a.n}: keyOverride without a defect notice`);
      const was = setText(a.sets[0]);
      const now = setText(q.keyOverride);
      if (was === now) {
        issues.push(`Q${a.n}: keyOverride repeats ${AUTHORITY}'s key ${was}`);
        return a;
      }
      changed.push(`Q${a.n}: ${was} -> ${now}`);
      return { n: a.n, type: "MSQ", sets: [[...q.keyOverride].sort()], printed: `${AUTHORITY} keyed ${was}` };
    }
    issues.push(`Q${a.n}: keyOverride is the wrong shape for a ${a.type}`);
    return a;
  });
  for (const n of over.keys()) if (!key.answers.some((a) => a.n === n)) issues.push(`Q${n}: keyOverride on a question the key lacks`);
  return { key: { ...key, answers }, issues, changed };
}

/** A year with no published key: each question's own `answer` (our derivation) as the key. */
export function keyFromAnswers(paper: string, questions: WbQuestion[]): UceedKey {
  const s = wbSitting(paper);
  if (PAPERS[paper].set !== null) throw new Error(`${paper} has WBJEEB's key: build it with keyFromSet`);
  const answers: KeyEntry[] = questions.map((q) => {
    const msq = sectionOf(s.kind, q.n).category === 3;
    const cat = msq ? 3 : sectionOf(s.kind, q.n).category;
    if (q.answer === undefined) throw new Error(`Q${q.n}: no answer (a year with no key needs our derived answer)`);
    if (msq !== Array.isArray(q.answer)) {
      throw new Error(`Q${q.n}: category ${cat} takes ${msq ? "a set of letters" : "one letter"}, the answer is ${JSON.stringify(q.answer)}`);
    }
    return Array.isArray(q.answer) ? { n: q.n, type: "MSQ", sets: [[...q.answer].sort()] } : { n: q.n, type: "MCQ", value: q.answer };
  });
  return { year: s.year, answers };
}

/** A question's Bengali as the translation RPC takes it, or null when it has none. */
export function bengaliOf(q: WbQuestion): { text: string; options: { label: Letter; text: string }[] } | null {
  if (!q.bn) return null;
  return {
    text: q.bn.text,
    options: q.bn.options.flatMap((t, i) => (t && t.trim() ? [{ label: LETTERS[i], text: t }] : [])),
  };
}

/**
 * planPaper (the UCEED core, WBJEEB as the key's authority) plus WBJEE's own rules: the paper's
 * question count, each question in its section's subject and type and a catalog chapter, each
 * with its Bengali unless `bnMissing` says why not, and no dash in the Bengali.
 */
export function planWbPaper(paper: string, transcription: WbPaper, key: UceedKey): Plan {
  const s = wbSitting(paper);
  const kind = kindOf(paper);
  const extra: string[] = [];
  for (const q of transcription.questions) {
    if (q.n < 1 || q.n > s.total) {
      extra.push(`Q${q.n}: the paper has no question ${q.n}`);
      continue;
    }
    const { subject, category } = sectionOf(kind, q.n);
    const type = category === 3 ? "MSQ" : "MCQ";
    const chapters = CATALOG[subject as keyof typeof CATALOG] as readonly string[];
    if (q.subject !== subject) extra.push(`Q${q.n}: subject is ${q.subject}, the section is ${subject}`);
    else if (q.type !== type) {
      extra.push(`Q${q.n}: category ${category} is ${category === 3 ? "multiple-select" : "single-correct"}, the transcription says ${q.type}`);
    } else if (!q.chapter || !chapters.includes(q.chapter)) extra.push(`Q${q.n}: chapter "${q.chapter}" is not a WBJEE ${subject} chapter`);
    if (!q.bn || !q.bn.text.trim()) {
      if (!q.bnMissing) extra.push(`Q${q.n}: no Bengali`);
    } else {
      if (q.bn.options.length !== 4) extra.push(`Q${q.n}: Bengali options must be 4 (null where the option is printed once)`);
      if ([q.bn.text, ...q.bn.options].some((v) => v && DASH.test(v))) extra.push(`Q${q.n}: Bengali holds a dash`);
    }
  }
  if (transcription.questions.length !== s.total) extra.push(`the paper has ${s.total} questions, the transcription ${transcription.questions.length}`);
  const plan = planPaper(transcription, key, AUTHORITY);
  if (!extra.length) return plan;
  const bad = new Set(extra.map((e) => /^Q(\d+)/.exec(e)?.[1]).filter(Boolean).map(Number));
  return { ...plan, rows: plan.rows.filter((r) => !bad.has(r.n)), issues: [...plan.issues, ...extra] };
}
