/**
 * The pure core of the KCET lane. Spec: tests/kcet-lib.test.ts.
 *
 * A KCET subject paper is 60 single-correct MCQs, numbered 1-60 in KEA's version order. A paper
 * is planned by the UCEED core (planPaper) with KEA as the key's authority; this file adds what
 * is KCET's own: the paper id ("2022-mathematics"), reading one cell of KEA's key table, and the
 * chapter catalog.
 */
import { KCET_SUBJECT_NAMES, type KcetSubjectSlug } from "../../src/lib/mocks/blueprints";
import { planPaper, type KeyEntry, type Plan, type UceedKey, type UceedPaper } from "../uceed/lib";
import { CATALOG, VERSION } from "./config";

export type KcetSitting = {
  paper: string;
  year: number;
  subject: (typeof KCET_SUBJECT_NAMES)[KcetSubjectSlug];
  /** The KEA version whose numbering the paper follows; null when it follows none (2026). */
  version: string | null;
  /** The card's credit line: the version, when there is one. */
  pyqNote: string | null;
  sourceFile: string;
  mockSlug: string;
  mockTitle: string;
};

/** "2022-mathematics" -> its year, subject and KEA version. Only papers with a version exist. */
export function kcetSitting(paper: string): KcetSitting {
  const m = /^(\d{4})-(physics|chemistry|mathematics)$/.exec(paper);
  const version = VERSION[paper];
  if (!m || version === undefined) throw new Error(`unknown KCET paper "${paper}" (expected e.g. 2022-mathematics, with its version in config.ts)`);
  const year = Number(m[1]);
  const subject = KCET_SUBJECT_NAMES[m[2] as KcetSubjectSlug];
  return {
    paper,
    year,
    subject,
    version,
    pyqNote: version ? `Version ${version}` : null,
    sourceFile: version ? `KCET ${year} ${subject} (version ${version})` : `KCET ${year} ${subject}`,
    mockSlug: `kcet-${year}-${m[2]}`,
    mockTitle: `KCET ${year} ${subject}`,
  };
}

/** A KEA cell that is not one answer: marks to every candidate, or the question left out of the marks. */
export type KeaGrace = { grace: "all" | "excluded" };
type Mcq = Extract<KeyEntry, { type: "MCQ"; value: string }>;
export type KeaCell = Omit<Mcq, "n"> | KeaGrace;

const LETTER = ["A", "B", "C", "D"];
const GRACE_ALL = "KEA's final key gives every candidate the mark for this question.";
const GRACE_EXCLUDED = "KEA left this question out of the marks, as outside the syllabus.";

/**
 * One cell of KEA's key table. KEA numbers options 1-4; "23" or "2 or 3" accepts both (the first
 * is kept, the second rides as `also`); G, GRACE or 1234 gives every candidate the mark; EX (the
 * 2024 provisional key) or 7 (its final key) leaves the question out of the marks.
 */
export function keaCell(cell: string): KeaCell {
  const c = cell.trim().toUpperCase();
  if (c === "G" || c === "GRACE" || c === "1234") return { grace: "all" };
  if (c === "EX" || c === "7") return { grace: "excluded" };
  const digits = c.replace(/\s*OR\s*/g, "");
  if (!/^[1-4]{1,3}$/.test(digits) || new Set(digits).size !== digits.length) throw new Error(`KEA key cell "${cell}" is not an option 1-4`);
  const [value, ...also] = [...digits].map((d) => LETTER[Number(d) - 1]);
  return also.length ? { type: "MCQ", value, also, printed: cell.trim() } : { type: "MCQ", value };
}

/**
 * planPaper (the UCEED core) plus KCET's own rules: each question is an MCQ of the paper's
 * subject numbered 1-60, its chapter is in the KCET catalog, and every number is transcribed.
 */
export function planKcetPaper(paper: string, transcription: UceedPaper, key: UceedKey): Plan {
  const sitting = kcetSitting(paper);
  const chapters = CATALOG[sitting.subject] as readonly string[];
  const extra: string[] = [];
  for (const q of transcription.questions) {
    if (q.n < 1 || q.n > 60) {
      extra.push(`Q${q.n}: the paper has no question ${q.n}`);
      continue;
    }
    if (q.subject !== sitting.subject) extra.push(`Q${q.n}: subject is ${q.subject}, the paper is ${sitting.subject}`);
    else if (q.type !== "MCQ") extra.push(`Q${q.n}: KCET prints only single-correct MCQs, the transcription says ${q.type}`);
    else if (!q.chapter || !chapters.includes(q.chapter)) extra.push(`Q${q.n}: chapter "${q.chapter}" is not a KCET ${sitting.subject} chapter`);
  }
  if (transcription.questions.length !== 60) extra.push(`the paper has 60 questions, the transcription ${transcription.questions.length}`);
  // A cell KEA graced (G, 1234) or left out (EX, 7) is keyed with the worked answer, kept as
  // `printed`: the question opens with this notice and is grace in mocks.
  const byN = new Map(key.answers.map((a) => [a.n, a]));
  const questions = transcription.questions.map((q) => {
    const printed = byN.get(q.n)?.printed;
    if (!printed || q.defect) return q;
    const cell = keaCell(printed);
    if (!("grace" in cell)) return q;
    return { ...q, defect: cell.grace === "all" ? GRACE_ALL : GRACE_EXCLUDED };
  });
  const plan = planPaper({ ...transcription, questions }, key, "KEA");
  if (!extra.length) return plan;
  const bad = new Set(extra.map((e) => /^Q(\d+)/.exec(e)?.[1]).filter(Boolean).map(Number));
  return { ...plan, rows: plan.rows.filter((r) => !bad.has(r.n)), issues: [...plan.issues, ...extra] };
}
