/**
 * Pure core of the MPSC Marathi-solutions job (2026-12-18): a student reading
 * MPSC Group B & C in Marathi (मराठी) saw every explanation in English, because
 * the Marathi copies (question_translations, migration 0118) carry the printed
 * question but no solution.
 *
 * A Marathi solution here carries the CHECKED English solution's content into
 * Marathi: same facts, same steps, same numbers, same answer. It is never a new
 * solve, so the key is never in question. `judgeMarathi` is the gate every draft
 * passes before mr-sol-apply.ts writes it; spec tests/mpsc-mr-solutions.test.ts.
 * The rules a draft is written to: scripts/mpsc/MR_SOLUTIONS.md.
 */
import { solutionProblems } from "../lib/solutionText";
import { hasMethodNote } from "../../src/lib/questions/methodNotes";
import { devanagariShare, numberTokens } from "../mh-ssc-10/marathi";

export type MrRow = {
  id: string;
  visibility: string;
  publish_blocked: string | null;
  cancelled_note: string | null;
  /** The English solution (questions.solution). */
  solution: string | null;
  /** The Marathi copy (question_translations, lang 'mr'), or null when there is none. */
  mr: { text: string; solution: string | null } | null;
  options: { label: string; is_correct: boolean }[];
};

export type MrVerdict =
  | { kind: "write"; solution: string; warnings: string[] }
  | { kind: "reject"; problems: string[] }
  | { kind: "skip"; reason: string };

/** The last line every Marathi MCQ solution ends on (the MPSC Mains convention). */
export const LAST_LINE = /^म्हणून उत्तर \(([A-D])\)/;

function keyOf(row: MrRow): string | null {
  const correct = row.options.filter((o) => o.is_correct);
  return correct.length === 1 ? correct[0].label.toUpperCase() : null;
}

/** Why a row is not this job's to fill, or null when it is. */
export function mrSkipReason(row: MrRow): string | null {
  if (row.visibility !== "PUBLIC") return `${row.visibility} row`;
  if (row.publish_blocked) return "publish blocked";
  if (row.cancelled_note) return "cancelled or withdrawn";
  if (!(row.solution ?? "").trim()) return "no English solution to carry";
  if (!row.mr) return "no Marathi question";
  if ((row.mr.solution ?? "").trim()) return "already has a Marathi solution";
  if (keyOf(row) === null) return "no key";
  return null;
}

export function judgeMarathi(draft: string | undefined, row: MrRow): MrVerdict {
  const out = mrSkipReason(row);
  if (out) return { kind: "skip", reason: out };
  const solution = (draft ?? "").trim();
  if (!solution) return { kind: "reject", problems: ["no draft"] };

  const key = keyOf(row) as string;
  const problems = solutionProblems(solution);
  if (hasMethodNote(solution)) problems.push("method note");
  const share = devanagariShare(solution);
  if (share !== null && share < 0.5) problems.push(`mostly Latin letters (Devanagari ${Math.round(share * 100)}%)`);
  const last = solution.split("\n").pop() ?? "";
  const m = last.match(LAST_LINE);
  if (!m) problems.push(`last line is not "म्हणून उत्तर (${key}) ..."`);
  else if (m[1] !== key) problems.push(`last line names (${m[1]}), the key is (${key})`);
  if (problems.length) return { kind: "reject", problems };

  // Same working, same numbers. A difference can be honest (a number written
  // as a word), so it is a warning to read, never a rejection.
  const warnings: string[] = [];
  const en = numberTokens(row.solution as string);
  const mr = numberTokens(solution);
  if (en.join(" ") !== mr.join(" ")) warnings.push(`numbers differ: English [${en.join(" ")}] vs Marathi [${mr.join(" ")}]`);
  return { kind: "write", solution, warnings };
}

/** The batch folder under generated-papers/solutions/ (`--folder=`): one per set, so two can run at once. */
export function batchFolder(name: string | undefined): string {
  if (name === undefined) return "mpsc-mr";
  if (!/^mpsc-mr(-[a-z0-9]+)*$/.test(name)) throw new Error(`--folder must look like mpsc-mr-<set>, got "${name}"`);
  return name;
}
