/**
 * The pure core of the institute-tests lane (ISI B.Stat/B.Math, CMI BSc, CUSAT CAT).
 * Spec: tests/inst-lib.test.ts. README.md has the method.
 *
 * ── WHERE EACH PART OF A ROW COMES FROM ──────────────────────────────────────
 *   stem, options, context      the institute's own paper, read from its page images
 *                               into data/<exam>/<paper>.blocks.txt
 *   chapter, subtopic,          the main session, solving BEFORE reading any key
 *   difficulty, solution
 *   answer                      the institute's key where one is printed (CUSAT);
 *                               else two blind passes that must agree (ISI, CUSAT 2021)
 *   written answers             no key compare; CMI's own solutions are the check
 *
 * Owner policy 2026-10-29, as it applies here:
 *   - solver agrees with the key: the key's answer.
 *   - solver disagrees: a person reads it. The key stays and the solution is
 *     rewritten to teach it, OR (certain) the key is corrected with a notice.
 *   - the key cancels it ("X") or accepts two options: a notice and grace in mocks.
 */
import { styleIssues } from "../ugc-net/lib";
import { textIssues } from "../cisce-pyq/lib";
import { figureAwareHash } from "../ssc-cgl/figures";
import { contentHash, numericContentHash, subjectiveContentHash } from "../../src/lib/upload/hash";
import type { ParsedRowPayload } from "../../src/lib/upload/validate";

export const LETTERS = ["A", "B", "C", "D"] as const;
export type Letter = (typeof LETTERS)[number];
export type QType = "MCQ" | "MSQ" | "SUBJ" | "NUM";
export type Difficulty = "Easy" | "Moderate" | "Hard";
const DIFF: Record<string, Difficulty> = { E: "Easy", M: "Moderate", H: "Hard" };

export type InstQuestion = {
  n: number;
  /** The number a student sees ("2", "B3"); defaults to n. */
  no: string;
  type: QType;
  chapter: string;
  subtopic: string;
  difficulty: Difficulty;
  figure: boolean;
  /** optfig: the options are pictures (Q<nn>-A.png ...), so their text may be empty. */
  optionFigures: boolean;
  context?: string;
  text: string;
  options: { label: Letter; text: string }[];
  solution: string;
};
export type Parsed = { questions: InstQuestion[]; contexts: Record<string, string>; issues: string[] };

/**
 * The transcription format, one block per question:
 *
 *   @@context P1            (shared text for a run of questions)
 *   ...
 *   @@ n | MCQ|MSQ|SUBJ | chapter | subtopic | E|M|H [| fig] [| optfig] [| ctx=P1] [| no=2a]
 *   stem
 *   (A) option            (MCQ/MSQ; a line not opening "(X) " continues the option)
 *   ...
 *   ==
 *   solution, ending **Answer: (B)** for MCQ/MSQ
 */
export function parseBlocks(src: string): Parsed {
  const issues: string[] = [];
  const contexts: Record<string, string> = {};
  const questions: InstQuestion[] = [];
  const chunks = src.replace(/\r\n/g, "\n").split(/^@@/m).slice(1);
  const seen = new Set<number>();
  for (const chunk of chunks) {
    const nl = chunk.indexOf("\n");
    const head = (nl < 0 ? chunk : chunk.slice(0, nl)).trim();
    const body = nl < 0 ? "" : chunk.slice(nl + 1);
    const ctx = /^context\s+(\S+)$/.exec(head);
    if (ctx) {
      contexts[ctx[1]] = body.trim();
      continue;
    }
    const f = head.split("|").map((s) => s.trim());
    const n = Number(f[0]);
    const at = `Q${f[0]}`;
    if (!Number.isInteger(n) || n < 1) {
      issues.push(`bad header "@@${head}"`);
      continue;
    }
    if (seen.has(n)) issues.push(`${at}: duplicate`);
    seen.add(n);
    const type = f[1] as QType;
    if (!["MCQ", "MSQ", "SUBJ", "NUM"].includes(type)) issues.push(`${at}: type "${f[1]}" is not MCQ, MSQ, SUBJ or NUM`);
    const choice = type === "MCQ" || type === "MSQ";
    const difficulty = DIFF[f[4] ?? ""];
    if (!difficulty) issues.push(`${at}: difficulty "${f[4] ?? ""}" is not E, M or H`);
    if (!f[2] || !f[3]) issues.push(`${at}: needs a chapter and a subtopic`);
    const flags = f.slice(5);
    const opt = (k: string) => flags.find((x) => x.startsWith(`${k}=`))?.slice(k.length + 1);
    const split = body.split(/^==\s*$/m);
    if (split.length < 2 || !split.slice(1).join("==").trim()) issues.push(`${at}: no solution (a line "==" then the working)`);
    const solution = split.slice(1).join("==").trim();
    const lines = split[0].split("\n");
    const stem: string[] = [];
    const options: { label: Letter; text: string }[] = [];
    for (const line of lines) {
      const m = /^\(([A-D])\)\s?(.*)$/.exec(line);
      if (m && choice) options.push({ label: m[1] as Letter, text: m[2] });
      else if (options.length) options[options.length - 1].text += `\n${line}`;
      else stem.push(line);
    }
    for (const o of options) o.text = o.text.trim();
    const optionFigures = flags.includes("optfig");
    if (choice && !optionFigures) for (const o of options) if (!o.text) issues.push(`${at}: option ${o.label} is empty (say optfig if the options are pictures)`);
    if (choice && options.map((o) => o.label).join("") !== "ABCD") issues.push(`${at}: needs options A-D in order, has ${options.map((o) => o.label).join("") || "none"}`);
    const text = stem.join("\n").trim();
    if (!text) issues.push(`${at}: empty stem`);
    const context = opt("ctx");
    questions.push({
      n,
      no: opt("no") ?? String(n),
      type,
      chapter: f[2] ?? "",
      subtopic: f[3] ?? "",
      difficulty,
      figure: flags.includes("fig"),
      optionFigures,
      ...(context ? { context } : {}),
      text,
      options: choice ? options : [],
      solution,
    });
  }
  for (const q of questions) if (q.context && !(q.context in contexts)) issues.push(`Q${q.n}: context ${q.context} not defined`);
  return { questions, contexts, issues };
}

/** The last **Answer: ...** line of a solution, as "B" or "A,C" (sorted); null if none. */
export function answerFromSolution(solution: string): string | null {
  const m = [...solution.matchAll(/\*\*Answer:\s*([^*]+)\*\*/g)].pop();
  if (!m) return null;
  const letters = (m[1].match(/\b[A-D]\b/g) ?? []).sort();
  return letters.length ? [...new Set(letters)].join(",") : null;
}

/** The last **Answer: ...** line of a NUM solution as a number; null if it is not one. */
export function numericFromSolution(solution: string): number | null {
  const m = [...solution.matchAll(/\*\*Answer:\s*([^*]+)\*\*/g)].pop();
  if (!m) return null;
  const v = m[1].trim().replace(/^\\\(|\\\)$/g, "").trim();
  return /^-?\d+(\.\d+)?$/.test(v) ? Number(v) : null;
}

/**
 * A key or second pass: question number -> "B" | "A,C" (an MSQ set) | "X" (cancelled,
 * full marks to all) | "B/D" (either accepted).
 */
export type AnswerMap = Record<number, string>;

export type Adjudication = {
  n: number;
  /** Replaces the solver's working; must reach the key's answer. */
  solution?: string;
  /** The key is wrong and the answer certain: the corrected answer. Needs a notice. */
  correctKey?: string;
  /** No key: the settled answer when the two passes disagree. */
  answer?: string;
  notice?: string;
  grace?: true;
  chapter?: string;
  subtopic?: string;
  why?: string;
};

export type PaperSpec = {
  /** Whose key it is, in notices: "CUSAT's answer key". */
  authority: string;
  /** The subject a question number falls in. */
  subjectOf: (n: number) => string;
  /** Allowed chapter names per subject; a subject not listed is unchecked. */
  chapters?: Readonly<Record<string, readonly string[]>>;
};

export type PlannedRow = {
  n: number;
  no: string;
  subject: string;
  chapter: string;
  subtopic: string;
  difficulty: Difficulty;
  context?: string;
  text: string;
  solution: string;
  figure: boolean;
  optionFigures: boolean;
  format: "mcq" | "msq" | "subjective" | "numeric";
  /** NUM: the exact answer. */
  numericAnswer?: number;
  /** MCQ: the letter, or "CANCELLED". */
  answer?: Letter | "CANCELLED";
  /** MSQ: the correct set. */
  answers?: Letter[];
  options: { label: Letter; text: string; isCorrect: boolean }[];
  cancelledNote?: string;
  grace?: true;
};
export type Plan = { rows: PlannedRow[]; issues: string[] };

const CANCELLED = "X";
const norm = (s: string) => s.replace(/[\s()]/g, "").toUpperCase().split(",").filter(Boolean).sort().join(",");

export function planPaper(
  spec: PaperSpec,
  paper: Parsed,
  src: { key?: AnswerMap; pass2?: AnswerMap; adjudications?: readonly Adjudication[] },
): Plan {
  const issues: string[] = [...paper.issues];
  const rows: PlannedRow[] = [];
  const adj = new Map((src.adjudications ?? []).map((a) => [a.n, a]));
  for (const q of paper.questions) {
    const at = `Q${q.n}`;
    const a = adj.get(q.n);
    let notice = a?.notice?.trim() || undefined;
    let grace = a?.grace;
    let solution = a?.solution ?? q.solution;
    let answer: string | undefined;
    let cancelledNote: string | undefined;
    const before = issues.length;

    let numericAnswer: number | undefined;
    if (q.type === "NUM") {
      const mine = numericFromSolution(q.solution);
      if (mine === null) {
        issues.push(`${at}: the solution has no numeric **Answer: ...** line`);
        continue;
      }
      const other = src.key ? src.key[q.n] : src.pass2?.[q.n];
      if (other === undefined) {
        issues.push(src.key ? `${at}: not in the key` : `${at}: no second-pass answer`);
        continue;
      }
      if (Number(other) !== mine && a?.answer === undefined) {
        issues.push(src.key ? `${at}: solver ${mine} and ${spec.authority} ${other} disagree; adjudicate` : `${at}: first pass ${mine}, second pass ${other}; adjudicate`);
        continue;
      }
      numericAnswer = a?.answer !== undefined ? Number(a.answer) : mine;
      if (a?.solution && numericFromSolution(a.solution) !== numericAnswer) {
        issues.push(`${at}: the rewritten solution says ${numericFromSolution(a.solution)}, the settled answer ${numericAnswer}`);
        continue;
      }
    } else if (q.type !== "SUBJ") {
      const mine = answerFromSolution(q.solution);
      if (!mine) {
        issues.push(`${at}: the solution has no **Answer: ...** line`);
        continue;
      }
      if (q.type === "MCQ" && mine.includes(",")) issues.push(`${at}: an MCQ solution names ${mine}`);
      if (src.key) {
        const k = src.key[q.n];
        if (k === undefined) {
          issues.push(`${at}: not in the key`);
          continue;
        }
        if (k === CANCELLED) {
          answer = q.type === "MCQ" ? "CANCELLED" : "";
          cancelledNote = `${spec.authority} cancelled this question and gave full marks to every candidate.`;
          grace = true;
        } else if (k.includes("/")) {
          const accepted = k.split("/").map(norm);
          answer = accepted.includes(mine) ? mine : accepted[0];
          notice ??= `${spec.authority} accepts both (${accepted.join(") and (")}) for this question. The answer marked here is (${answer}).`;
          grace = true;
        } else if (a?.correctKey) {
          if (!notice) {
            issues.push(`${at}: correcting ${spec.authority} (${norm(k)} -> ${norm(a.correctKey)}) needs a notice`);
            continue;
          }
          answer = norm(a.correctKey);
        } else if (mine !== norm(k)) {
          if (!a?.solution) {
            issues.push(`${at}: solver ${mine} and ${spec.authority} ${norm(k)} disagree; adjudicate`);
            continue;
          }
          const redone = answerFromSolution(a.solution);
          if (redone !== norm(k)) {
            issues.push(`${at}: the rewritten solution says ${redone}, the key ${norm(k)}`);
            continue;
          }
          answer = norm(k);
        } else answer = norm(k);
      } else {
        const p2 = src.pass2?.[q.n];
        if (p2 === undefined) {
          issues.push(`${at}: no second-pass answer`);
          continue;
        }
        if (norm(p2) !== mine && !a?.answer) {
          issues.push(`${at}: first pass ${mine}, second pass ${norm(p2)}; adjudicate`);
          continue;
        }
        answer = a?.answer ? norm(a.answer) : mine;
        if (a?.solution && answerFromSolution(a.solution) !== answer) {
          issues.push(`${at}: the rewritten solution says ${answerFromSolution(a.solution)}, the settled answer ${answer}`);
          continue;
        }
      }
    }
    if (grace && !notice && !cancelledNote) {
      issues.push(`${at}: grace needs a notice telling students why`);
      continue;
    }
    if (notice) solution = `**Note:** ${notice}\n\n${solution}`;
    issues.push(...textIssues(`${at} text`, q.text), ...textIssues(`${at} solution`, solution), ...styleIssues(`${at} solution`, solution));
    for (const o of q.options) issues.push(...textIssues(`${at} option ${o.label}`, o.text));
    const subject = spec.subjectOf(q.n);
    const chapter = a?.chapter ?? q.chapter;
    const allowed = spec.chapters?.[subject];
    if (allowed && !allowed.includes(chapter)) issues.push(`${at}: chapter "${chapter}" is not in the ${subject} catalog`);
    if (issues.length > before) continue;

    const set = answer && answer !== "CANCELLED" ? (answer.split(",") as Letter[]) : [];
    const format = q.type === "SUBJ" ? "subjective" : q.type === "NUM" ? "numeric" : q.type === "MSQ" ? "msq" : "mcq";
    rows.push({
      n: q.n,
      no: q.no,
      subject,
      chapter,
      subtopic: a?.subtopic ?? q.subtopic,
      difficulty: q.difficulty,
      ...(q.context ? { context: paper.contexts[q.context] } : {}),
      text: q.text,
      solution,
      figure: q.figure,
      optionFigures: q.optionFigures,
      format,
      ...(format === "mcq" ? { answer: (answer as Letter | "CANCELLED") } : {}),
      ...(format === "msq" ? { answers: set } : {}),
      ...(format === "numeric" ? { numericAnswer } : {}),
      options: q.options.map((o) => ({ ...o, isCorrect: set.includes(o.label) })),
      ...(cancelledNote ? { cancelledNote } : {}),
      ...(grace ? { grace: true as const } : {}),
    });
  }
  if (src.key) {
    const have = new Set(paper.questions.map((q) => q.n));
    for (const n of Object.keys(src.key).map(Number)) if (!have.has(n)) issues.push(`Q${n}: in the key but not transcribed`);
  }
  return { rows, issues };
}

const DB_DIFF: Record<Difficulty, ParsedRowPayload["difficulty"]> = { Easy: "EASY", Moderate: "MODERATE", Hard: "HARD" };

/**
 * A planned row as commitStaged takes it. An MCQ/MSQ hashes on text + options + answer, a written
 * row on stem + context; a figure's bytes are folded in, so two questions with the same words
 * and different pictures never merge.
 */
export function toPayload(row: PlannedRow, figures: Buffer[]): ParsedRowPayload {
  const base = {
    sourceRow: row.n,
    questionNumber: row.no,
    subjectName: row.subject,
    chapterName: row.chapter,
    subtopicName: row.subtopic,
    text: row.text,
    difficulty: DB_DIFF[row.difficulty],
    solution: row.solution,
    ...(row.context ? { context: row.context } : {}),
  };
  if (row.format === "numeric") {
    return { ...base, questionFormat: "numeric", options: [], numericAnswer: row.numericAnswer, contentHash: figureAwareHash(numericContentHash(row.text, row.context ?? null), figures) };
  }
  if (row.format === "subjective") {
    return { ...base, questionFormat: "subjective", options: [], contentHash: figureAwareHash(subjectiveContentHash(row.text, row.context ?? null), figures) };
  }
  const answer = row.format === "msq" ? (row.answers ?? []).join(", ") || "CANCELLED" : row.answer!;
  return {
    ...base,
    questionFormat: row.format,
    options: row.options.map((o) => ({ label: o.label, text: o.text, isCorrect: o.isCorrect })),
    contentHash: figureAwareHash(contentHash(row.text, row.options.map((o) => o.text), answer), figures),
    ...(row.cancelledNote ? { cancelledNote: row.cancelledNote } : {}),
  };
}
