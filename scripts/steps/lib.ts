/**
 * Pure core of step-set drafting (migration 0374, the card's Step by step).
 * export.ts writes the slices, agents draft (BRIEF.md), assemble.ts builds each
 * draft with lib/steps buildStepSet and writes the blind items, a second agent
 * answers each check without seeing its step (BLIND_BRIEF.md), and apply.ts
 * keeps only the checks that solver got right. Spec: tests/steps-pipeline.test.ts.
 */
import type { NotesConceptTree } from "../../src/lib/chat/conceptSearch";
import { CHECKS_MIN, type StepSet } from "../../src/lib/steps/core";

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
  context: string | null;
  text: string;
  /** The question's own options, without the key. */
  questionOptions: { label: string; text: string }[];
  /** The steps the card shows before this check. */
  stepsSoFar: string[];
  question: string;
  /** The check's three options in card order; the solver answers 0, 1 or 2. */
  options: string[];
};

/** One item per check: what the card shows at that moment, and nothing more. */
export function blindItems(
  id: string,
  q: { text: string; context: string | null; options: { label: string; text: string }[] },
  set: StepSet
): BlindItem[] {
  const out: BlindItem[] = [];
  set.steps.forEach((s, i) => {
    if (!s.check) return;
    out.push({
      key: `${id}#${i}`,
      context: q.context,
      text: q.text,
      questionOptions: q.options.map((o) => ({ label: o.label, text: o.text })),
      stepsSoFar: set.steps.slice(0, i).map((p) => p.text),
      question: s.check.question,
      options: s.check.options.map((o) => o.text),
    });
  });
  return out;
}

/** Letters and digits only, LaTeX commands and markup gone: "\\(V = IR\\)" and "V = IR" read the same. */
const plain = (t: string) => t.toLowerCase().replace(/\\[a-z]+/g, "").replace(/[^a-z0-9]/g, "");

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
  const option = plain(options[pick]);
  return option.includes(said) || said.includes(option) ? pick : undefined;
}

/** The set with every check the blind solver missed (or skipped) turned into a plain step. */
export function keepVerified(set: StepSet, answers: Record<number, number | undefined>): { set: StepSet; dropped: number[]; checks: number } {
  const dropped: number[] = [];
  const steps = set.steps.map((s, i) => {
    if (!s.check) return s;
    if (answers[i] === s.check.right) return s;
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
export function stepsSql(rows: { id: string; set: StepSet; hash: string; checks: number }[], tag: string): string {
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
