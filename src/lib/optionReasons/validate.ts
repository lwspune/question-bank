/**
 * Wrong-option reasons: the shape of one reason and the writing rules every
 * one must pass (QUESTION_PAGES_SPEC.md 8.3 and 8.4, owner 2026-12-01). Pure.
 * Spec: tests/option-reasons.test.ts.
 *
 * A batch file (scripts/option-reasons/batches/<batch>.json) holds these rows
 * until the table exists; the later commit script runs the same checks, and
 * the table's own CHECKs will mirror them, so a row is judged once by one rule.
 */
import { hasMethodNote } from "@/lib/questions/methodNotes";

export const MISTAKE_KINDS = [
  "calculation_slip",
  "sign_or_units",
  "misread_question",
  "partial_answer",
  "mixed_up_fact",
  "rule_misapplied",
  "other",
] as const;
export type MistakeKind = (typeof MISTAKE_KINDS)[number];

/** verifier_passed: one writer, and a verifier read the row and did not flag it (batch 5 on, VERIFY_BRIEF.md). */
export const CHECKED_HOW = ["recomputed", "fact_checked", "both_agreed", "verifier_passed", "settled_by_hand"] as const;
export type CheckedHow = (typeof CHECKED_HOW)[number];

/** One or two sentences: about 200 characters at most (8.4). */
export const REASON_MAX = 200;

export type ReasonEntry = {
  question_id: string;
  /** A WRONG option of that question. */
  label: string;
  /** The question's content_hash when the reason was written; a later edit hides the reason until re-checked. */
  content_hash: string;
  /** The student-facing sentence, or null when no_common_reason. */
  reason: string | null;
  /** A filler option: no real mistake leads to it, so nothing is shown. */
  no_common_reason: boolean;
  mistake_kind: MistakeKind | null;
  checked_how: CheckedHow;
};

export type QuestionForReasons = {
  id: string;
  contentHash: string;
  options: readonly { label: string; isCorrect: boolean }[];
};

/** Words about HOW a reason was made: a student can do nothing with them (the method-notes rule, 0280). */
const METHOD_WORDS = /\b(verified|the solver|solvers?|PYQ Vault|we (?:checked|derived|worked)|derived by|checked by|both passes|our key)\b/i;

/** An em or en dash, or a spaced double hyphen (the voice rule, tests/voice-ratchet.test.ts). */
const DASHES = /[—–]|\s--\s/;

/** Second person: the reason names the mistake, not the student (8.4). */
const SECOND_PERSON = /\byou(?:r|rs|'re|'ve)?\b/i;

/** LaTeX outside \( \): a backslash command or $ maths left in prose, or an unclosed zone. */
function latexProblem(text: string): string | null {
  if (/\$/.test(text)) return "LaTeX in $...$; write maths inside \\( \\)";
  let prose = "";
  let i = 0;
  while (i < text.length) {
    const open = text.indexOf("\\(", i);
    if (open < 0) {
      prose += text.slice(i);
      break;
    }
    prose += text.slice(i, open);
    const close = text.indexOf("\\)", open + 2);
    if (close < 0) return "LaTeX zone \\( is never closed";
    i = close + 2;
  }
  if (/\\\)/.test(prose)) return "LaTeX zone closes without opening";
  if (/\\[A-Za-z]+/.test(prose)) return "LaTeX command outside \\( \\)";
  return null;
}

export function validateEntry(e: ReasonEntry, q: QuestionForReasons): string[] {
  const out: string[] = [];
  const where = `${e.question_id} ${e.label}`;
  if (e.question_id !== q.id) out.push(`${where}: belongs to another question`);
  const option = q.options.find((o) => o.label === e.label);
  if (!option) out.push(`${where}: ${e.label} is not an option of this question`);
  else if (option.isCorrect) out.push(`${where}: ${e.label} is the key, not a wrong option`);
  if (e.content_hash !== q.contentHash) out.push(`${where}: content_hash does not match the question (edited since?)`);
  if (!(CHECKED_HOW as readonly string[]).includes(e.checked_how)) out.push(`${where}: unknown checked_how "${e.checked_how}"`);

  const text = e.reason?.trim() ?? "";
  if (e.no_common_reason && text) out.push(`${where}: both a reason and no_common_reason`);
  if (!e.no_common_reason && !text) out.push(`${where}: neither a reason nor no_common_reason`);
  if (e.no_common_reason) return out;

  if (!e.mistake_kind || !(MISTAKE_KINDS as readonly string[]).includes(e.mistake_kind)) {
    out.push(`${where}: a reason needs a known mistake_kind`);
  }
  if (!text) return out;
  if (text.length > REASON_MAX) out.push(`${where}: reason is ${text.length} characters, over ${REASON_MAX}`);
  if (DASHES.test(text)) out.push(`${where}: em dash or spaced dash; use a full stop, comma or colon`);
  if (hasMethodNote(text) || METHOD_WORDS.test(text)) out.push(`${where}: method words; say the mistake, not how it was found`);
  if (SECOND_PERSON.test(text)) out.push(`${where}: names the student ("you"); name the mistake instead`);
  const latex = latexProblem(text);
  if (latex) out.push(`${where}: ${latex}`);
  return out;
}

/** Every wrong option of the question exactly once, each one valid. */
export function validateQuestionEntries(entries: readonly ReasonEntry[], q: QuestionForReasons): string[] {
  const out: string[] = [];
  const seen = new Map<string, number>();
  for (const e of entries) {
    seen.set(e.label, (seen.get(e.label) ?? 0) + 1);
    out.push(...validateEntry(e, q));
  }
  for (const o of q.options) {
    if (o.isCorrect) continue;
    const n = seen.get(o.label) ?? 0;
    if (n === 0) out.push(`${q.id}: missing ${o.label}`);
    if (n > 1) out.push(`${q.id}: ${o.label} appears twice`);
  }
  return out;
}
