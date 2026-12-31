/**
 * Pure core of step-set drafting (migration 0374, the card's Step by step).
 * export.ts writes the slices, agents draft (BRIEF.md), assemble.ts builds each
 * draft with lib/steps buildStepSet and writes the blind items, a second agent
 * answers each check without seeing its step (BLIND_BRIEF.md), and apply.ts
 * keeps only the checks that solver got right. Spec: tests/steps-pipeline.test.ts.
 */
import type { NotesConceptTree } from "../../src/lib/chat/conceptSearch";
import { CHECKS_MIN, isSharedRef, type SharedCheck, type StoredStepSet } from "../../src/lib/steps/core";

/** Every concept card of the notes chapter(s) the question's tags point into: "subtopic/concept" -> title. */
export function chapterConcepts(tree: NotesConceptTree, tagSubtopics: readonly string[]): Map<string, string> {
  const wanted = new Set(tagSubtopics);
  const out = new Map<string, string>();
  for (const [, , subs] of tree) {
    if (!subs.some(([slug]) => wanted.has(slug))) continue;
    for (const [sub, , cards] of subs) for (const [slug, name] of cards) out.set(`${sub}/${slug}`, name);
  }
  return out;
}

/** Shorter than this, a solution is a bare answer with nothing to split into steps. */
export const SOLUTION_MIN_CHARS = 60;

export type ExportRow = {
  question_format: "mcq" | "numeric" | "subjective";
  publish_blocked: string | null;
  cancelled_note: string | null;
  solution: string | null;
  numeric_answer: number | null;
  options: { label: string; text: string; is_correct: boolean }[];
  hasSteps: boolean;
};

/** Why a row is left out of the export, or null to draft it. */
export function exportSkip(r: ExportRow): string | null {
  if (r.hasSteps) return "already has steps";
  if (r.publish_blocked) return "publish blocked";
  if (r.cancelled_note) return "cancelled or withdrawn";
  if (!r.solution?.trim()) return "no solution";
  if (r.solution.trim().length < SOLUTION_MIN_CHARS) return "solution too short to split";
  if (r.question_format === "mcq" && r.options.filter((o) => o.is_correct).length !== 1) return "MCQ without exactly one correct option";
  if (r.question_format === "numeric" && r.numeric_answer === null) return "numeric without an answer";
  return null;
}

export type BlindItem = {
  /** "<questionId>#<step index>" */
  key: string;
  /** false: answer the check. true: say whether `step` uses `answer` (a bank check placed on it). */
  fit: boolean;
  context: string | null;
  text: string;
  /** The question's own options, without the key. */
  questionOptions: { label: string; text: string }[];
  /** The steps the card shows before this check. */
  stepsSoFar: string[];
  question: string;
  /** The check's three options in card order; the solver answers 0, 1 or 2 (fit: false). */
  options?: string[];
  /** fit: true only: the step the bank check sits before, and the check's right answer. */
  step?: string;
  answer?: string;
};

/**
 * One item per check. A question's own check: what the card shows at that
 * moment, to be answered blind. A bank check (already answered blind once, in
 * its bank): whether the step it sits before really uses its answer, since no
 * code rule can tell (on the pilot a wording match missed 32 of 128 good fits).
 */
export function blindItems(
  id: string,
  q: { text: string; context: string | null; options: { label: string; text: string }[] },
  set: StoredStepSet,
  bank: ReadonlyMap<string, SharedCheck> = new Map()
): BlindItem[] {
  const out: BlindItem[] = [];
  set.steps.forEach((s, i) => {
    if (!s.check) return;
    const base = {
      key: `${id}#${i}`,
      context: q.context,
      text: q.text,
      questionOptions: q.options.map((o) => ({ label: o.label, text: o.text })),
      stepsSoFar: set.steps.slice(0, i).map((p) => p.text),
    };
    if (isSharedRef(s.check)) {
      const c = bank.get(s.check.use);
      if (c) out.push({ ...base, fit: true, question: c.question, step: s.text, answer: c.options[c.right].text });
      return;
    }
    out.push({ ...base, fit: false, question: s.check.question, options: s.check.options.map((o) => o.text) });
  });
  return out;
}

/** A fit answer as apply keeps it: yes or no when its copied step text is this step's, else undefined (no answer). */
export function blindFit(value: unknown, stepText: string): boolean | undefined {
  if (!value || typeof value !== "object") return undefined;
  const { fits, step } = value as { fits?: unknown; step?: unknown };
  if (typeof fits !== "boolean" || typeof step !== "string") return undefined;
  const said = plain(step);
  return said && copiedFrom(said, stepText) ? fits : undefined;
}

/** The bank's blind items: each check on its own, with no question around it and no answer. */
export function bankBlindItems(checks: readonly SharedCheck[]): { key: string; question: string; options: string[] }[] {
  return checks.map((c) => ({ key: c.id, question: c.question, options: c.options.map((o) => o.text) }));
}

/** A chapter's folder under bank/: "cbse-class-12--physics--alternating-current". */
export function chapterKey(exam: string, subject: string, chapter: string): string {
  const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return [exam, subject, chapter].map(slug).join("--");
}

/** At most n items, spread evenly across the list, in order. */
export function sampleEvenly<T>(items: readonly T[], n: number): T[] {
  if (items.length <= n) return [...items];
  return Array.from({ length: n }, (_, i) => items[Math.floor((i * items.length) / n)]);
}

/**
 * Letters and digits only, markup gone: "\\(V = IR\\)" and "V = IR" read the same,
 * and so do maths a blind reader wrote in words ("alpha", "5x10^-3") and its
 * markup: layout commands go, a symbol command keeps its name, \\times reads as x.
 */
const LAYOUT = /\\(?:mathrm|mathbf|mathit|text|textbf|textit|operatorname|left|right|big|Big|dfrac|tfrac|frac|displaystyle|quad|qquad|cdot|,|;|!|:| )/g;
export const plain = (t: string) =>
  t.replace(LAYOUT, " ").replace(/\\times/g, "x").replace(/\\([a-zA-Z]+)/g, "$1").toLowerCase().replace(/[^a-z0-9]/g, "");
/** The same with every command dropped, for symbols typed as characters ("C#N", "->", "0-5 C"). */
const bare = (t: string) => t.replace(/\\[a-zA-Z]+/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
/** Is the copied text part of this full text, read either way? */
const copiedFrom = (said: string, full: string) => plain(full).includes(said) || bare(full).includes(said);

/**
 * A blind answer as apply keeps it: the option index when the solver's copied
 * text is part of that option, -1 for "cannot tell", else undefined (no
 * answer). The text is what catches a solver that slipped a row (pilot,
 * 2026-12-23: five picks on two questions were the NEXT item's answers).
 */
export function blindPick(value: unknown, options: readonly string[]): number | undefined {
  if (!value || typeof value !== "object") return undefined;
  const { pick, text } = value as { pick?: unknown; text?: unknown };
  if (pick === -1) return -1;
  if (typeof pick !== "number" || !Number.isInteger(pick) || pick < 0 || pick >= options.length) return undefined;
  const said = typeof text === "string" ? plain(text) : "";
  if (!said) return undefined;
  return copiedFrom(said, options[pick]) || said.includes(plain(options[pick])) ? pick : undefined;
}

/**
 * The set with every check that failed its blind item turned into a plain
 * step: a question's own check the solver missed (or skipped), a bank check
 * the reader did not say fits its step.
 */
export function keepVerified(
  set: StoredStepSet,
  answers: Record<number, number | undefined>,
  fits: Record<number, boolean | undefined> = {}
): { set: StoredStepSet; dropped: number[]; checks: number } {
  const dropped: number[] = [];
  const steps = set.steps.map((s, i) => {
    if (!s.check) return s;
    if (isSharedRef(s.check) ? fits[i] === true : answers[i] === s.check.right) return s;
    dropped.push(i);
    return { text: s.text, check: null };
  });
  return { set: { steps }, dropped, checks: steps.filter((s) => s.check).length };
}

export const enoughChecks = (checks: number) => checks >= CHECKS_MIN;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/**
 * INSERT statements for a batch. Dollar-quoted with a per-run tag, so LaTeX
 * backslashes and quotes need no escaping. An existing set is replaced only
 * when it is STALE (its solution has changed since), never a fresh one.
 */
export function stepsSql(rows: { id: string; set: StoredStepSet; hash: string; checks: number }[], tag: string): string {
  if (!/^[a-z0-9]+$/i.test(tag)) throw new Error(`bad quote tag: ${tag}`);
  return rows
    .map(({ id, set, hash, checks }) => {
      if (!UUID.test(id)) throw new Error(`not a uuid: ${id}`);
      if (!/^[0-9a-f]{64}$/.test(hash)) throw new Error(`bad hash for ${id}`);
      const json = JSON.stringify(set);
      if (json.includes(`$${tag}$`)) throw new Error(`set for ${id} holds the quote tag`);
      return (
        `INSERT INTO public.question_steps (question_id, steps, solution_hash, checks) ` +
        `VALUES ('${id}', $${tag}$${json}$${tag}$::jsonb, '${hash}', ${checks}) ` +
        `ON CONFLICT (question_id) DO UPDATE SET steps = excluded.steps, solution_hash = excluded.solution_hash, checks = excluded.checks, updated_at = now() ` +
        `WHERE public.question_steps.solution_hash <> excluded.solution_hash;`
      );
    })
    .join("\n");
}

/**
 * INSERT statements for the bank checks a batch's sets name, to run before the
 * sets in the same transaction (the trigger refuses a set naming a missing
 * check). A check already there is never replaced: a fix is a new check.
 */
export function bankSql(rows: { check: SharedCheck; chapterId: string }[], tag: string): string {
  if (!/^[a-z0-9]+$/i.test(tag)) throw new Error(`bad quote tag: ${tag}`);
  const q = (v: string) => {
    if (v.includes(`$${tag}$`)) throw new Error("a bank check holds the quote tag");
    return `$${tag}$${v}$${tag}$`;
  };
  return rows
    .map(({ check: c, chapterId }) => {
      if (!UUID.test(c.id) || !UUID.test(chapterId)) throw new Error(`not a uuid: ${c.id} / ${chapterId}`);
      return (
        `INSERT INTO public.step_checks (id, chapter_id, kind, concept, concept_name, question, options, right_option) ` +
        `VALUES ('${c.id}', '${chapterId}', ${q(c.kind)}, ${q(c.concept ?? "")}, ${c.conceptName === null ? "NULL" : q(c.conceptName)}, ` +
        `${q(c.question)}, ${q(JSON.stringify(c.options))}::jsonb, ${c.right}) ON CONFLICT (id) DO NOTHING;`
      );
    })
    .join("\n");
}

/** The pipeline's cap (owner, 2026-12-23): every check is a tap before the next step. */
export const PIPELINE_CHECKS_MAX = 3;
export const PIPELINE_SHARED_MAX = 2;

/** Why a drafted set is over the cap, or null when it is within it. */
export function capProblem(set: StoredStepSet): string | null {
  const checks = set.steps.filter((s) => s.check);
  const shared = checks.filter((s) => isSharedRef(s.check)).length;
  if (checks.length > PIPELINE_CHECKS_MAX) return `${checks.length} checks, at most ${PIPELINE_CHECKS_MAX}`;
  if (shared > PIPELINE_SHARED_MAX) return `${shared} bank checks, at most ${PIPELINE_SHARED_MAX}`;
  return null;
}

/** Under this share of the stored solution's length, a set has dropped the working. */
const WORKING_MIN = 0.4;
/** A step under this many characters must state a relation, or it says nothing. */
const STUB_MAX = 30;
const RELATION = /[=<>]|\\(?:leq?|geq?|neq?|approx|propto|sim|equiv|in|to|rightarrow|Rightarrow|rightleftharpoons)(?![a-zA-Z])/;
/** "The answer is (C).", "The value is 5": the letter or the number, and nothing about it. */
const BARE_END = /^(?:so|hence|thus)?,?\s*(?:the\s+)?(?:correct\s+)?(?:answer|value|option)(?:\s+is)?\s*(?:\(?[A-Ha-h]\)?|\\?\(?\s*-?[\d.]+\s*\\?\)?)\s*\.?$/i;

/**
 * Why a set is too thin to teach, or null (2026-12-31): JEE Mains groups drifted into steps like
 * "Viscosity." and "The answer is (C)." with the working left out, and passed every other rule.
 */
export function thinProblem(set: StoredStepSet, solution: string): string | null {
  const texts = set.steps.map((s) => s.text.trim());
  const last = texts[texts.length - 1];
  if (BARE_END.test(last)) return "the last step only names the answer: say the result too";
  const stub = texts.findIndex((t, i) => i < texts.length - 1 && t.length < STUB_MAX && !RELATION.test(t));
  if (stub >= 0) return `step ${stub + 1} says nothing by itself: "${texts[stub]}"`;
  const chars = texts.reduce((n, t) => n + t.length, 0);
  if (solution.length > 200 && chars < WORKING_MIN * solution.length) return `the steps keep only ${Math.round((100 * chars) / solution.length)}% of the solution's working`;
  return null;
}
