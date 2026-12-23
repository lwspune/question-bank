/**
 * Pure core of hint drafting (migration 0370). export.ts writes the slices,
 * agents draft from them (HINT_BRIEF.md), and apply.ts judges each draft
 * against the row RE-READ at write time, so a key changed since the export is
 * what the hint is checked against. Spec: tests/hints-judge.test.ts.
 */
import { hintProblems, type HintQuestion } from "../../src/lib/questions/hintCheck";
import { solutionProblems } from "../lib/solutionText";

export type HintDraft = { hint?: string; skip?: string; imageSeen?: boolean };

export type HintVerdict = { kind: "write"; hint: string } | { kind: "skip"; reason: string } | { kind: "reject"; problems: string[] };

export function judgeHint(draft: HintDraft, q: HintQuestion, opts: { hasImage: boolean }): HintVerdict {
  if (typeof draft.skip === "string" && draft.skip.trim()) return { kind: "skip", reason: draft.skip.trim() };
  if (typeof draft.hint !== "string" || !draft.hint.trim()) return { kind: "reject", problems: ["neither a hint nor a skip"] };
  const hint = draft.hint.trim();
  const problems = [...hintProblems(hint, q), ...solutionProblems(hint)];
  if (opts.hasImage && draft.imageSeen !== true) problems.push("figure not opened (imageSeen missing)");
  return problems.length ? { kind: "reject", problems: [...new Set(problems)] } : { kind: "write", hint };
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/**
 * The UPDATE statements for a batch of hints. Dollar-quoted with a per-run
 * tag, so quotes and LaTeX backslashes need no escaping; `hint IS NULL` keeps
 * a re-run from overwriting a hint someone has since corrected.
 */
export function hintSql(rows: { id: string; hint: string }[], tag: string): string {
  if (!/^[a-z0-9]+$/i.test(tag)) throw new Error(`bad quote tag: ${tag}`);
  return rows
    .map(({ id, hint }) => {
      if (!UUID.test(id)) throw new Error(`not a uuid: ${id}`);
      if (hint.includes(`$${tag}$`)) throw new Error(`hint for ${id} holds the quote tag`);
      return `UPDATE public.questions SET hint = $${tag}$${hint}$${tag}$ WHERE id = '${id}' AND hint IS NULL;`;
    })
    .join("\n");
}

/** The export's --subject filter: no filter takes every row; else only rows whose subject is named exactly. */
export function subjectWanted(subject: string | null, wanted: readonly string[]): boolean {
  if (!wanted.length) return true;
  return subject !== null && wanted.includes(subject);
}

/**
 * No hint on a vocabulary question (owner run 2026-12-23, wave 2): on a synonym,
 * antonym, idiom, one-word or spelling item a hint restates the answer in other
 * words ("roots for hatred and human being" for Misanthrope), which the leak
 * check cannot see. Language papers only; the whole chapter counts, because the
 * instruction often sits in the shared context, not the stem. Returns the skip
 * reason, or null to judge the draft as usual.
 */
const VOCAB_STEM =
  /synonym|antonym|opposite\s+(in\s+)?meaning|one[- ]word|idiom|(closest|similar|nearest|same)\s+(in\s+)?meaning|correctly\s+spelt|misspelt|incorrectly\s+spelt|spelling|meaning\s+of\s+the\s+(given\s+|underlined\s+)?word/i;
const VOCAB_SUBJECTS = new Set(["English", "English (First Language)", "Marathi"]);
const VOCAB_CHAPTERS = new Set([
  "Vocabulary",
  "Idioms and Phrases",
  "One-Word Substitution",
  "Spelling",
  "Synonyms and Antonyms",
  "Vocabulary and Word Usage",
  "वाक्प्रचार व म्हणी (Idioms and Proverbs)",
  "शब्दसमूहाबद्दल एक शब्द (One-Word Substitution)",
  "समानार्थी व विरुद्धार्थी शब्द (Synonyms and Antonyms)",
]);

export function vocabularySkip(q: { subject: string | null; chapter: string | null; text: string; context: string | null }): string | null {
  if (!q.subject || !VOCAB_SUBJECTS.has(q.subject)) return null;
  if ((q.chapter && VOCAB_CHAPTERS.has(q.chapter)) || VOCAB_STEM.test(q.text)) return "vocabulary: a hint would name the answer";
  return null;
}
