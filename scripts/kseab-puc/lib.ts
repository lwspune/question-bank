// Pure core for the Karnataka II PUC lane (tests/kseab-puc-lib.test.ts).
//
// A paper is one JSON file, data/<id>.questions.json, English only (owner,
// 2026-12-04). It moves through two stages, and paperIssues checks each:
//
//   transcribed  read from the English print: question, chapter, subtopic,
//                difficulty. NO answer and NO solution.
//   solved       every MCQ keyed (the blind pass agreed with KSEAB's scheme of
//                evaluation, or a person settled the disagreement) and every row
//                carrying a solution in our own words.
//
// The answer flow: derived/<id>.blind.json (MCQ letters worked out with the
// scheme unread) + derived/<id>.key.json (the scheme's letters, as printed) +
// derived/<id>.solutions.json + data/<id>.settled.json -> applySolutions.
import { contentHash, subjectiveContentHash } from "../../src/lib/upload/hash";
import { normalizeNewlines } from "../../src/lib/text/normalizeNewlines";
import { hasMethodNote } from "../../src/lib/questions/methodNotes";
import type { OptionLabel, ParsedRowPayload } from "../../src/lib/upload/validate";
import { findLatexImbalance, findTableWithoutSeparator } from "../upsc/lib";
import { solverVoice } from "../ras/lib";
import { SUBJECTS, type KaSubject, type KaSubjectKey } from "./config";

export type Label = "A" | "B" | "C" | "D";
const LABELS: Label[] = ["A", "B", "C", "D"];

export type KaQuestion = {
  /** Unique within the paper: "Q1".."Q45" (the paper numbers straight through). */
  ref: string;
  /** As printed: "16", "38". */
  questionNumber: string;
  /** The printed PART: "A".."E". */
  section: string;
  marks: number;
  format: "mcq" | "subjective";
  chapter: string;
  subtopic: string;
  /** The bank's own scale (the `difficulty` enum, migration 0001). */
  difficulty: "EASY" | "MODERATE" | "HARD";
  stem: string;
  /** Text several rows share, e.g. the word list of the fill-in-the-blanks. */
  context?: string;
  options?: { label: string; text: string }[];
  answer?: Label;
  /** A defective MCQ where no printed option is right (settled by hand). */
  noCorrectOption?: boolean;
  /** Why this MCQ is given to every candidate in mocks (src/lib/mocks/flawed.json). */
  grace?: string;
  solution?: string;
  /** The question's printed figure: 1-based page of the English print, box as page fractions. */
  figure?: { page: number; region?: [number, number, number, number]; note?: string };
  /** What the transcriber saw and did not "fix": a misprint, an unclear digit. */
  /** An OR alternative: the ref of the printed question it replaces (UP convention, read by papers:build). */
  alternativeTo?: string;
  _flag?: string;
};

export type KaPaper = {
  /** "<code>-EX<n>", e.g. "33-EX2". */
  paper: string;
  year: number;
  subject: KaSubjectKey;
  /** The transcriber's page map. */
  pages?: string;
  questions: KaQuestion[];
};

export type PaperFile = { id: string; subject: KaSubjectKey; year: number; exam: number; kind: "QP" | "MP"; file: string };

/** KSEAB's file name -> the paper. Throws on anything outside the scope. */
export function parsePaperFile(name: string): PaperFile {
  const m = /^(\d{2})_(QP|MP)_EX(\d)_(20\d\d)\.pdf$/i.exec(name);
  if (!m) throw new Error(`not a KSEAB paper file name: ${name}`);
  const [, code, kind, exam, label] = m;
  const subject = Object.values(SUBJECTS).find((s) => s.code === code);
  if (!subject) throw new Error(`${name}: subject code ${code} is outside this lane's scope (PCMB)`);
  // The label is the cycle the page serves now; the papers are the previous cycle's.
  const year = Number(label) - 1;
  return { id: `${year}-${code}-EX${exam}`, subject: subject.key, year, exam: Number(exam), kind: kind.toUpperCase() as "QP" | "MP", file: name };
}

/** The two source PDFs of a paper id ("2026-33-EX1"). */
export function filesFor(id: string): { qp: string; mp: string } {
  const m = /^(20\d\d)-(\d{2})-EX(\d)$/.exec(id);
  if (!m) throw new Error(`bad paper id ${id}: want e.g. 2026-33-EX1`);
  const [, year, code, exam] = m;
  const label = Number(year) + 1;
  return { qp: `${code}_QP_EX${exam}_${label}.pdf`, mp: `${code}_MP_EX${exam}_${label}.pdf` };
}

/** Every row of a paper carries this, so one DELETE removes exactly that paper. */
export function sourceFileFor(p: KaPaper): string {
  return `kseab-puc-2-pyq-${p.year}-${p.paper}`;
}

/** The public sitting note; the year is pyq_year. */
export function pyqNoteFor(p: KaPaper): string {
  return `Exam ${p.paper.split("-EX")[1]}`;
}

const prose = (s: string) => s.replace(/\\\([\s\S]*?\\\)/g, " ");

export type Stage = "transcribed" | "solved";

/** Every hard error in a paper at the given stage. Empty = ok. */
export function paperIssues(p: KaPaper, catalog: Map<string, string[]>, stage: Stage, opts: { expectMcq?: number } = {}): string[] {
  const out: string[] = [];
  const subject = SUBJECTS[p.subject];
  if (!subject) return [`paper: unknown subject "${p.subject}"`];
  const refs = new Set<string>();
  for (const q of p.questions) {
    if (refs.has(q.ref)) out.push(`${q.ref}: duplicate ref`);
    refs.add(q.ref);
  }

  for (const q of p.questions) {
    const id = q.ref;
    if (!q.questionNumber?.trim()) out.push(`${id}: no questionNumber`);
    if (!/^[A-E]$/.test(q.section)) out.push(`${id}: section "${q.section}" (want the printed PART, A-E)`);
    if (q.section === "E" && !subject.regularPartE) {
      out.push(`${id}: Part E of ${subject.subjectName} is for visually-challenged students only; leave it out`);
    }
    const subs = catalog.get(q.chapter);
    if (!subs) out.push(`${id}: chapter "${q.chapter}" is not in the catalog`);
    else if (!subs.includes(q.subtopic)) out.push(`${id}: subtopic "${q.subtopic}" is not under ${q.chapter}`);
    if (!["EASY", "MODERATE", "HARD"].includes(q.difficulty)) out.push(`${id}: difficulty "${q.difficulty}" (want EASY, MODERATE or HARD)`);
    if (!(q.marks > 0)) out.push(`${id}: marks ${q.marks}`);
    if (q.alternativeTo && !refs.has(q.alternativeTo)) out.push(`${id}: alternativeTo "${q.alternativeTo}" names no row`);

    if (q.format === "mcq") {
      const labels = (q.options ?? []).map((o) => o.label);
      if (labels.join("") !== "ABCD") out.push(`${id}: mcq needs options A-D, has ${labels.join(" ") || "none"}`);
      (q.options ?? []).forEach((o) => {
        if (!o.text?.trim()) out.push(`${id}: option ${o.label} is blank`);
      });
    } else if (q.format === "subjective") {
      if (q.options?.length) out.push(`${id}: a written row carries options`);
    } else {
      out.push(`${id}: format "${q.format as string}"`);
    }

    const fields: [string, string | undefined][] = [
      ["stem", q.stem],
      ["context", q.context],
      ["solution", q.solution],
      ...(q.options ?? []).map((o): [string, string] => [`option ${o.label}`, o.text]),
    ];
    if (!q.stem?.trim()) out.push(`${id}: stem is blank`);
    for (const [name, text] of fields) {
      if (!text) continue;
      const latex = findLatexImbalance(text);
      if (latex) out.push(`${id}: ${name}: ${latex}`);
      const table = findTableWithoutSeparator(text);
      if (table) out.push(`${id}: ${name}: ${table}`);
      if (normalizeNewlines(text) !== text) out.push(`${id}: ${name} has a literal \\n`);
    }

    if (stage === "transcribed") {
      if (q.answer || q.solution) out.push(`${id}: carries an answer at the transcribed stage`);
    } else {
      if (q.format === "mcq" && !q.answer && !q.noCorrectOption) out.push(`${id}: mcq has no answer`);
      if (q.noCorrectOption && q.answer) out.push(`${id}: noCorrectOption but answer ${q.answer}`);
      if (q.noCorrectOption && !q.grace) out.push(`${id}: noCorrectOption without a grace reason`);
      if (q.answer && !LABELS.includes(q.answer)) out.push(`${id}: answer "${q.answer}" is not A-D`);
      if (!q.solution?.trim()) out.push(`${id}: no solution`);
      else {
        if (hasMethodNote(q.solution)) out.push(`${id}: solution carries a method note (owner rule 2026-11-22)`);
        let own = prose(q.solution).replace(/\b[\w]+(?:-[\w]+)+\b/g, " ");
        for (const m of `${q.stem} ${q.context ?? ""}`.matchAll(/\S+\s+[Mm][ey]\s+\S+/g)) own = own.split(m[0]).join(" ");
        const voice = solverVoice(own);
        if (voice.length) out.push(`${id}: solution reads as solver notes (${voice.join(", ")})`);
      }
    }
  }

  if (opts.expectMcq !== undefined) {
    const n = p.questions.filter((q) => q.format === "mcq").length;
    if (n !== opts.expectMcq) out.push(`paper: ${n} MCQ(s), expected ${opts.expectMcq}`);
  }
  return [...new Set(out)];
}

export type Dispute = { ref: string; blind: Label | null; key: Label | null };

/** The blind pass's MCQ letters against the board's: what agrees, and every ref that does not. */
export function keySummary(
  questions: KaQuestion[],
  blind: Record<string, Label>,
  key: Record<string, Label>
): { agreed: Record<string, Label>; disputed: Dispute[] } {
  const agreed: Record<string, Label> = {};
  const disputed: Dispute[] = [];
  for (const q of questions) {
    if (q.format !== "mcq") continue;
    const b = blind[q.ref] ?? null;
    const k = key[q.ref] ?? null;
    if (b && b === k) agreed[q.ref] = b;
    else disputed.push({ ref: q.ref, blind: b, key: k });
  }
  return { agreed, disputed };
}

/** A row settled by hand: the right letter (null = no printed option is right) and the solution that shows it. */
export type Settled = Record<string, { answer?: Label | null; grace?: string; solution: string; note?: string }>;

/**
 * Write answers and solutions into a transcribed paper. An MCQ is keyed only
 * where the blind pass agreed with the board's scheme or a person settled it;
 * any other disagreement throws, so a guess can never reach the file.
 */
export function applySolutions(
  p: KaPaper,
  blind: Record<string, Label>,
  key: Record<string, Label>,
  solutions: Record<string, string>,
  settled: Settled
): KaPaper {
  const { agreed, disputed } = keySummary(p.questions, blind, key);
  const open = disputed.filter((d) => !settled[d.ref]);
  if (open.length) throw new Error(`unsettled: ${open.map((d) => `${d.ref} (blind ${d.blind ?? "-"}, key ${d.key ?? "-"})`).join(", ")}`);
  const questions = p.questions.map((q) => {
    const s = settled[q.ref];
    const solution = (s?.solution ?? solutions[q.ref])?.trim();
    if (!solution) throw new Error(`${q.ref}: no solution`);
    const keyless = q.format === "mcq" && s?.answer === null;
    const answer = q.format === "mcq" && !keyless ? (s?.answer ?? agreed[q.ref]) : undefined;
    const out: KaQuestion = { ...q, solution };
    if (answer) out.answer = answer;
    if (keyless) out.noCorrectOption = true;
    if (s?.grace) out.grace = s.grace;
    return out;
  });
  return { ...p, questions };
}

export type KeyReview = { ref: string; verdict: "confirmed" | "defect_preserved"; note: string };

const opt = (l: string) => `(${l.toLowerCase()})`;

/**
 * One question_reviews verdict (method source_key_crosscheck) per MCQ of a
 * SOLVED paper: how the blind pass and the stored key stand against the
 * scheme. `alsoAccepted` lists options the scheme printed as a second answer.
 * Throws on an MCQ the scheme does not key: a review needs its ground truth.
 */
export function keyReviews(
  p: KaPaper,
  blind: Record<string, Label | null>,
  key: Record<string, Label>,
  alsoAccepted: Record<string, Label[]>,
  schemeFile: string
): KeyReview[] {
  const out: KeyReview[] = [];
  for (const q of p.questions) {
    if (q.format !== "mcq") continue;
    const k = key[q.ref];
    if (!k) throw new Error(`${q.ref}: no key in the scheme`);
    const b = blind[q.ref] ?? null;
    const parts: string[] = [];
    if (b === k) parts.push(`Blind pass agreed with KSEAB's scheme of evaluation (${schemeFile}): ${opt(k)}.`);
    else parts.push(`Blind pass gave ${b ? opt(b) : "no answer"}; the scheme (${schemeFile}) gives ${opt(k)}`);
    let verdict: KeyReview["verdict"] = "confirmed";
    if (q.answer === k) {
      if (b !== k) parts[0] += ", and the stored key follows it.";
    } else {
      verdict = "defect_preserved";
      parts[0] += b === k ? "" : ".";
      parts.push(q.noCorrectOption ? `Stored with no correct option (grace): ${q.grace ?? ""}`.trim() : `Stored key ${q.answer ? opt(q.answer) : "none"} departs from the scheme.`);
    }
    const extra = alsoAccepted[q.ref] ?? [];
    if (extra.length) parts.push(`The scheme also gave the mark for ${extra.map(opt).join(" and ")}.`);
    out.push({ ref: q.ref, verdict, note: parts.join(" ") });
  }
  return out;
}

/** A solved paper -> the rows commitStaged takes. Throws on an unsolved MCQ. */
export function buildRows(p: KaPaper, subject: KaSubject): ParsedRowPayload[] {
  return p.questions.map((q, i) => {
    const base = {
      sourceRow: i + 1,
      questionNumber: q.questionNumber,
      subjectName: subject.subjectName,
      chapterName: q.chapter,
      subtopicName: q.subtopic,
      text: q.stem,
      difficulty: q.difficulty as ParsedRowPayload["difficulty"],
      ...(q.context ? { context: q.context } : {}),
      ...(q.solution ? { solution: q.solution } : {}),
    };
    if (q.format === "subjective") {
      return { ...base, questionFormat: "subjective" as const, options: [], contentHash: subjectiveContentHash(q.stem, q.context ?? null) };
    }
    if (!q.answer && !q.noCorrectOption) throw new Error(`${q.ref}: mcq has no answer`);
    const opts = q.options ?? [];
    return {
      ...base,
      questionFormat: "mcq" as const,
      options: opts.map((o) => ({ label: o.label as OptionLabel, text: o.text, isCorrect: o.label === q.answer })),
      contentHash: contentHash(q.stem, opts.map((o) => o.text), q.answer ?? ""),
    };
  });
}
