/**
 * Rewording a stored step set (2026-12-31, retext.ts). The checks, their order and
 * the number of steps stay exactly as stored: students' saved picks name a step by
 * its number, and every check has already passed its blind read.
 */
import { hasMethodNote } from "../../src/lib/questions/methodNotes";
import { buildStepSet, isSharedRef, type SharedCheck, type StepCheck, type StoredStepSet } from "../../src/lib/steps/core";
import { solutionProblems } from "../lib/solutionText";
import { thinProblem } from "./lib";

export type RetextContext = {
  stem: string;
  context: string | null;
  correctLabel: string | null;
  correctOptionText: string | null;
  numericAnswer: number | null;
  numericAnswerMax: number | null;
  solution: string;
  bank: Map<string, SharedCheck>;
};

/** New questions for checks, by step number from 1. Only the question changes: options, their order and the answer stay.
 *  A whole check stands in for one that was attached to the wrong question (main session only). */
export type Asks = Readonly<Record<string, string | StepCheck>>;

/** The stored set with new words, or null when the number of steps differs. */
export function retextSet(old: StoredStepSet, texts: readonly string[], asks: Asks = {}): StoredStepSet | null {
  if (texts.length !== old.steps.length) return null;
  return {
    steps: old.steps.map((s, i) => {
      const question = asks[String(i + 1)];
      if (typeof question === "object" && s.check) return { text: texts[i], check: question };
      return { text: texts[i], check: typeof question === "string" && s.check && !isSharedRef(s.check) ? { ...s.check, question } : s.check };
    }),
  };
}

const askProblems = (old: StoredStepSet, asks: Asks): string[] =>
  Object.entries(asks).flatMap(([n, q]) => {
    const c = old.steps[Number(n) - 1]?.check;
    if (!c) return [`step ${n}: no check to reword`];
    if (typeof q === "object") return [];
    if (isSharedRef(c)) return [`step ${n}: a shared check, other questions use it`];
    const out = solutionProblems(q);
    const answer = bare(c.options[c.right].text);
    if (answer.length > 1 && bare(q).includes(answer)) out.push("the question gives its answer");
    if (pointsBack(q)) out.push("still points at something unnamed");
    if (/[–—]/.test(q) || hasMethodNote(q)) out.push("a dash or a method note");
    return out.map((why) => `step ${n} question: ${why}`);
  });

/** A draft is every step, or (export --ends) one string: the new last step, the others kept word for word. */
export function draftTexts(old: StoredStepSet, draft: readonly string[] | string): string[] {
  return typeof draft === "string" ? [...old.steps.slice(0, -1).map((s) => s.text), draft] : [...draft];
}

/** The texts with single steps replaced, by number from 1: a repair to one middle step of a set that only got an ending. */
export function fixedTexts(texts: readonly string[], fixes: Readonly<Record<string, string>> | undefined): string[] {
  const out = [...texts];
  for (const [n, text] of Object.entries(fixes ?? {})) {
    if (out[Number(n) - 1] === undefined) throw new Error(`no step ${n}`);
    out[Number(n) - 1] = text;
  }
  return out;
}

const ANY = "any/any";
const draftCheck = (c: StepCheck) => ({
  kind: c.kind,
  concept: ANY,
  question: c.question,
  right: c.options[c.right].text,
  wrongs: c.options.filter((_, i) => i !== c.right).map((o) => ({ text: o.text, why: o.why ?? "" })),
});

/** Every rule the rewrite breaks: the lane's own (buildStepSet), the text rules and the thin rule. */
export function retextProblems(old: StoredStepSet, texts: readonly string[], ctx: RetextContext, asks: Asks = {}): string[] {
  const set = retextSet(old, texts, asks);
  if (!set) return [`needs exactly ${old.steps.length} steps, has ${texts.length}`];
  const out: string[] = askProblems(old, asks);
  const built = buildStepSet(
    { id: "", steps: set.steps.map((s) => ({ text: s.text, ...(s.check ? { check: isSharedRef(s.check) ? s.check : draftCheck(s.check) } : {}) })) },
    { ...ctx, concepts: new Map([[ANY, ANY]]) }
  );
  if (!built.ok) out.push(built.error);
  const thin = thinProblem(set, ctx.solution);
  if (thin) out.push(thin);
  texts.forEach((t, i) => {
    for (const why of new Set(solutionProblems(t))) out.push(`step ${i + 1}: ${why}`);
    if (hasMethodNote(t)) out.push(`step ${i + 1}: a method note`);
    if (/[–—]/.test(t)) out.push(`step ${i + 1}: a dash`);
  });
  return out;
}

const bare = (t: string) => t.toLowerCase().replace(/[td]frac/g, "frac").replace(/frac\s*(\d)\s*(\d)/g, "frac{$1}{$2}").replace(/\\(?:left|right|[()[\],;:! ])|\s/g, "");
const words = (t: string) => new Set(t.toLowerCase().replace(/\\[a-z]+/g, " ").match(/\d+(?:\.\d+)?|[a-z]{2,}/g) ?? []);

/** Does the text say the answer? A rough match: the same maths, or most of its words. A rephrased answer is not seen. */
function says(text: string | undefined, answer: string): boolean {
  if (text === undefined) return false;
  if (bare(text).includes(bare(answer))) return true;
  const want = [...words(answer)];
  const have = words(text);
  return want.length > 0 && want.filter((w) => have.has(w)).length / want.length >= 0.6;
}

const answerOf = (check: StoredStepSet["steps"][number]["check"], bank: ReadonlyMap<string, SharedCheck>): string | null => {
  const c = isSharedRef(check) ? bank.get(check.use) : check;
  return c ? c.options[c.right].text : null;
};

/** Steps (from 1) that do not confirm the answer of the check the student has just done. A hint, not a verdict. */
export function unsaidAnswers(old: StoredStepSet, texts: readonly string[], bank: ReadonlyMap<string, SharedCheck>): number[] {
  return old.steps.flatMap((s, i) => {
    const answer = answerOf(s.check, bank);
    return answer !== null && !says(texts[i], answer) ? [i + 1] : [];
  });
}

/** The unsaid ones whose answer shows in the step AFTER, one step too late. */
export function lateAnswers(old: StoredStepSet, texts: readonly string[], bank: ReadonlyMap<string, SharedCheck>): number[] {
  return unsaidAnswers(old, texts, bank).filter((n) => says(texts[n], answerOf(old.steps[n - 1].check, bank) ?? ""));
}

const LEAD = "(?:(?:so|then|and|but|now|here|also|thus|hence|next)\\s+)*";
const POINTS = [
  new RegExp(`^${LEAD}(?:this|that|these|those|it|its|they|their|them|there)\\b`, "i"),
  /\b(?:is|are|was|does|do|did|to|of|in|on|at|for|from|with|under|by|as|than|after|before) (?:this|that|these|those|it|them)\b/i,
  /^(?:which|what) (?:one|two|three|vertex|value|point|side|case|is it|are they)\?$/i,
];

/** Does a check's question speak of something it does not name ("Its molar mass is")? A hint: the step before may name it. */
export const pointsBack = (question: string): boolean => POINTS.some((p) => p.test(question.trim()));

const symbols = (t: string): Set<string> =>
  new Set(t.replace(/\\(?:text|mathrm|operatorname)\{[^}]*\}/g, " ").match(/\\(?:alpha|beta|gamma|delta|theta|phi|lambda|mu|omega|rho|sigma|epsilon|tau|eta)\b|(?<![A-Za-z\\])[A-Za-z](?![A-Za-z])/g) ?? []);

/** A first check, before any step, that leans on working: "So x is", "the top", or a short one on a symbol the question lacks. */
const leansOnWorking = (question: string, stem: string): boolean =>
  /^(?:so|then|thus|hence|now|and)\b/i.test(question) ||
  /\bhere\b|\bthe (?:top|bottom)\b/i.test(question) ||
  (question.length < 40 && [...symbols(question)].some((x) => !/^[adeiCfI]$/.test(x) && !symbols(stem).has(x)));

/** Steps (from 1) whose check points at something unnamed. With the stem, also a first check that leans on unseen working. */
export function unseenChecks(set: StoredStepSet, bank: ReadonlyMap<string, SharedCheck>, stem?: string): number[] {
  return set.steps.flatMap((s, i) => {
    const c = isSharedRef(s.check) ? bank.get(s.check.use) : s.check;
    return c && (pointsBack(c.question) || (i === 0 && stem !== undefined && !isSharedRef(s.check) && leansOnWorking(c.question, stem))) ? [i + 1] : [];
  });
}

const numbers = (t: string) => (t.replace(/\{,\}|\\[,;:! ]/g, "").match(/\d+(?:\.\d+)?/g) ?? []).map((n) => String(Number(n)));

/** Numbers in the rewrite that nothing it was written from holds: read these, a slip hides here. */
export function newNumbers(texts: readonly string[], sources: readonly string[]): string[] {
  const known = new Set(sources.flatMap(numbers));
  return [...new Set(texts.flatMap(numbers))].filter((n) => !known.has(n));
}

/** UPDATEs that touch a row only while it is still the one the rewrite was made from. */
export function retextSql(rows: { id: string; set: StoredStepSet; hash: string; oldMd5: string }[], tag: string): string {
  if (!/^[a-z0-9]+$/i.test(tag)) throw new Error(`bad quote tag: ${tag}`);
  return rows
    .map(({ id, set, hash, oldMd5 }) => {
      if (!/^[0-9a-f-]{36}$/.test(id) || !/^[0-9a-f]{64}$/.test(hash) || !/^[0-9a-f]{32}$/.test(oldMd5)) throw new Error(`bad row ${id}`);
      const json = JSON.stringify(set);
      if (json.includes(`$${tag}$`)) throw new Error(`set for ${id} holds the quote tag`);
      return (
        `UPDATE public.question_steps SET steps = $${tag}$${json}$${tag}$::jsonb, updated_at = now() ` +
        `WHERE question_id = '${id}' AND solution_hash = '${hash}' AND md5(steps::text) = '${oldMd5}';`
      );
    })
    .join("\n");
}
