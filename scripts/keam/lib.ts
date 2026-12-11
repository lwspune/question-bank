/**
 * The pure core of the KEAM lane. Spec: tests/keam-lib.test.ts.
 *
 * A KEAM paper is one shift of CEE Kerala's computer-based test: 150 single-correct MCQs for
 * engineering, 75 for B.Pharm, each with FIVE options A-E, +4 / -1. The shared upload validator
 * takes four options, so this lane builds the bank's payload itself (as ENEM's does): content_hash
 * from the text, the five option texts and the answer, with any figure's bytes folded in.
 */
import { contentHash } from "../../src/lib/upload/hash";
import { normalizeNewlines } from "../../src/lib/text/normalizeNewlines";
import type { ParsedRowPayload, StoredOptionLabel } from "../../src/lib/upload/validate";
import { figureAwareHash, optionTextForBank } from "../ssc-cgl/figures";
import { AUTHORITY, CATALOG, EXAM_NAMES, PAPERS, SECTIONS, STREAM_LABEL, type KeamStream, type Section } from "./config";

const LETTERS: StoredOptionLabel[] = ["A", "B", "C", "D", "E"];
const DASH = /—| – | -- /;
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DIFFICULTY = { easy: "EASY", moderate: "MODERATE", hard: "HARD" } as const;

/**
 * One transcribed question (data/<paper>.questions.json, drafted by qk.py). `answer`: the letter
 * our solution reaches. `keyOverride`: our key where CEE's is plainly wrong, always with a
 * `defect` naming CEE's. `defect`: a student-facing notice for a question flawed as printed; it
 * opens the solution and makes the question grace in mocks. `crop`: where keam.py figures cuts it.
 */
export type KeamQuestion = {
  n: number;
  type: "MCQ";
  text: string;
  options: { label: string; text: string }[];
  figure: boolean;
  subject: string;
  chapter: string;
  subtopic: string;
  difficulty: string;
  solution: string;
  answer?: string | null;
  defect?: string;
  keyOverride?: string;
  crop?: { page: number; box: [number, number, number, number] };
};

/** CEE's key as keam.py writes it: {"1": "E", ..., "31": "X"}; X = cancelled. */
export type KeamKey = Record<string, string>;

export type KeamSitting = {
  paper: string;
  year: number;
  stream: KeamStream;
  shift: number;
  examName: string;
  total: number;
  sourceFile: string;
  /** The card's provenance: the shift and its date (under 48 characters). */
  pyqNote: string;
  /** The month's name, as every lane stores pyq_month. */
  pyqMonth: string;
  mockSlug: string;
  mockTitle: string;
};

/** "2025-e1" -> KEAM 2025 Engineering, Shift 1. Only the papers config.ts lists exist. */
export function keamSitting(paper: string): KeamSitting {
  const m = /^(\d{4})-([ep])(\d)$/.exec(paper);
  const info = PAPERS[paper];
  if (!m || !info) throw new Error(`unknown KEAM paper "${paper}" (expected e.g. 2025-e1 or 2025-p2, listed in config.ts PAPERS)`);
  const year = Number(m[1]);
  const stream: KeamStream = m[2] === "e" ? "engineering" : "pharmacy";
  const shift = Number(m[3]);
  const [, mm, dd] = info.date.split("-").map(Number);
  const label = STREAM_LABEL[stream];
  return {
    paper,
    year,
    stream,
    shift,
    examName: EXAM_NAMES[stream],
    total: stream === "engineering" ? 150 : 75,
    sourceFile: `KEAM ${year} ${label} Shift ${shift}`,
    pyqNote: `Shift ${shift}, ${dd} ${MONTHS[mm - 1].slice(0, 3)} ${year}`,
    pyqMonth: MONTHS[mm - 1],
    mockSlug: `keam-${stream}-${year}-s${shift}`,
    mockTitle: `KEAM ${year} ${label}, Shift ${shift}`,
  };
}

/** The paper's sections in printed order (2024 opened differently from 2025-2026). */
export function sectionsOf(paper: string): readonly Section[] {
  const s = keamSitting(paper);
  return SECTIONS[`${s.stream}-${s.year}`] ?? SECTIONS[s.stream];
}

export function subjectOf(paper: string, n: number): Section["subject"] {
  for (const s of sectionsOf(paper)) if (n <= s.to) return s.subject;
  throw new Error(`question ${n} is outside KEAM paper ${paper}`);
}

const CANCELLED = `${AUTHORITY} cancelled this question in its final key, so every candidate gets its marks.`;

export type KeamRow = {
  n: number;
  text: string;
  figure: boolean;
  subject: string;
  chapter: string;
  subtopic: string;
  difficulty: string;
  solution: string;
  options: { label: StoredOptionLabel; text: string }[];
  answer: StoredOptionLabel | "CANCELLED";
  cancelledNote?: string;
};
export type KeamPlan = { rows: KeamRow[]; issues: string[]; graced: { n: number; reason: string }[] };

const said = (solution: string) => [...solution.matchAll(/\*\*Answer:\s*\(([A-E])\)\s*\*\*/g)].pop()?.[1] ?? null;

/**
 * Every rule a paper must pass before it is committed: each printed number once, in its section's
 * subject, a catalog chapter, five options A-E, a classification and a solution that ends with
 * the key's letter (or our override, which needs a notice). A cancelled question is stored
 * keyless with CEE's cancellation as its notice. Notices and cancellations are grace in mocks.
 */
export function planKeamPaper(paper: string, questions: KeamQuestion[], key: KeamKey): KeamPlan {
  const s = keamSitting(paper);
  const issues: string[] = [];
  const rows: KeamRow[] = [];
  const graced: KeamPlan["graced"] = [];
  const seen = new Set<number>();
  for (const q of questions) {
    const before = issues.length;
    if (q.n < 1 || q.n > s.total) {
      issues.push(`Q${q.n}: the paper has no question ${q.n}`);
      continue;
    }
    if (seen.has(q.n)) issues.push(`Q${q.n}: transcribed twice`);
    seen.add(q.n);
    const subject = subjectOf(paper, q.n);
    const chapters = CATALOG[subject] as readonly string[];
    if (q.subject !== subject) issues.push(`Q${q.n}: subject is ${q.subject}, the section is ${subject}`);
    else if (!chapters.includes(q.chapter)) issues.push(`Q${q.n}: chapter "${q.chapter}" is not a KEAM ${subject} chapter`);
    if (q.options.map((o) => o.label).join() !== LETTERS.join()) issues.push(`Q${q.n}: options must be A, B, C, D, E`);
    if (q.options.some((o) => o.text === "[figure]") && !q.figure) issues.push(`Q${q.n}: options are in the figure but the question has no figure`);
    for (const field of ["subtopic", "solution"] as const) if (!q[field]?.trim()) issues.push(`Q${q.n}: no ${field}`);
    if (!(q.difficulty?.trim().toLowerCase() in DIFFICULTY)) issues.push(`Q${q.n}: difficulty must be Easy, Moderate or Hard`);
    if (DASH.test(q.solution ?? "")) issues.push(`Q${q.n}: solution has a dash, write a full stop or comma`);
    if (q.defect && DASH.test(q.defect)) issues.push(`Q${q.n}: defect note has a dash, write a full stop or comma`);
    for (const v of [q.text, q.solution ?? "", ...q.options.map((o) => o.text)]) {
      if (normalizeNewlines(v) !== v) issues.push(`Q${q.n}: literal backslash-n`);
    }
    const cell = key[String(q.n)];
    const ours = said(q.solution ?? "");
    if (!cell) issues.push(`Q${q.n}: not in the key`);
    else if (cell !== "X") {
      if (q.keyOverride !== undefined) {
        if (!q.defect) issues.push(`Q${q.n}: keyOverride without a defect notice`);
        else if (q.keyOverride === cell) issues.push(`Q${q.n}: keyOverride repeats ${AUTHORITY}'s key ${cell}`);
        else if (ours !== q.keyOverride) issues.push(`Q${q.n}: the solution says ${ours}, the override ${q.keyOverride}`);
      } else if (ours !== cell) issues.push(`Q${q.n}: the solution says ${ours}, ${AUTHORITY}'s key says ${cell}`);
    }
    if (issues.length > before) continue;

    const notice = q.defect?.trim();
    const answer: KeamRow["answer"] = cell === "X" ? "CANCELLED" : ((q.keyOverride ?? cell) as StoredOptionLabel);
    rows.push({
      n: q.n,
      text: q.text,
      figure: q.figure,
      subject,
      chapter: q.chapter,
      subtopic: q.subtopic,
      difficulty: q.difficulty,
      solution: notice ? `**Note:** ${notice}\n\n${q.solution.trim()}` : q.solution.trim(),
      options: q.options.map((o) => ({ label: o.label as StoredOptionLabel, text: o.text })),
      answer,
      ...(cell === "X" ? { cancelledNote: CANCELLED } : {}),
    });
    if (cell === "X") graced.push({ n: q.n, reason: CANCELLED });
    else if (notice) graced.push({ n: q.n, reason: notice });
  }
  if (questions.length !== s.total) issues.push(`the paper has ${s.total} questions, the transcription ${questions.length}`);
  return { rows, issues, graced };
}

/** The bank's payload for one planned row; `figure` = the cut figure's bytes, folded into the hash. */
export function keamPayload(row: KeamRow, figure: Buffer | null): ParsedRowPayload {
  const texts = row.options.map((o) => o.text);
  const base = contentHash(row.text, texts, row.answer);
  return {
    sourceRow: row.n,
    questionNumber: String(row.n),
    subjectName: row.subject,
    chapterName: row.chapter,
    subtopicName: row.subtopic,
    text: row.text,
    difficulty: DIFFICULTY[row.difficulty.trim().toLowerCase() as keyof typeof DIFFICULTY],
    solution: row.solution,
    options: row.options.map((o) => ({ label: o.label, text: figure ? optionTextForBank(o.text) : o.text, isCorrect: o.label === row.answer })),
    contentHash: figure ? figureAwareHash(base, [figure]) : base,
    ...(row.cancelledNote ? { cancelledNote: row.cancelledNote } : {}),
  };
}
