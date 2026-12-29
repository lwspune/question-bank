/**
 * The basics behind your mistakes (owner, 2026-12-29): one chapter's short
 * practice set made from the questions a student got wrong there.
 *
 * Every step-by-step solution carries quick checks (lib/steps), and most are
 * SHARED: one basic (a formula, property, definition or fact) used by many
 * questions of a chapter. So a student's missed questions name the basics
 * behind them, and one basic is often behind several. The set asks up to five
 * of those, the one behind the most mistakes first, and ends on a missed
 * question that uses them.
 *
 *  - A question's OWN checks are left out: "How many lone pairs stay on P?"
 *    means nothing away from its question.
 *  - Few students have five basics of their own in one chapter (16% of student
 *    and chapter pairs, 2026-12-29), so the set is topped up with the ones the
 *    chapter's questions use most, and says so on each ("Common in this
 *    chapter"). With none of their own left there is no set.
 *  - A basic answered right in the last week is not asked again (query.ts).
 *
 * Pure. Spec: tests/basics-plan.test.ts.
 */
import type { StepCheck, StepSet } from "@/lib/steps/core";

export const BASICS_MAX = 5;
/** Below this it is not a set: the drill serves the student better. */
export const BASICS_MIN = 3;
/** This many right in a row from the start, and the rest can be skipped. */
export const EARLY_STOP = 3;

export type MissedQuestion = { questionId: string; set: StepSet; /** The server can grade it (not a written answer). */ mcq: boolean };
export type CommonBasic = { checkId: string; questionId: string; set: StepSet };

export type Basic = StepCheck & {
  checkId: string;
  /** Where the pick is graded: a question carrying the check, and the step it stands before. */
  questionId: string;
  step: number;
  /** The missed questions it is behind; empty = common in the chapter. */
  behind: string[];
};

export type BasicsPlan = {
  basics: Basic[];
  /** The missed question the set ends on. */
  finalQuestionId: string;
  /** How many mistakes the first basic is behind. */
  topBehind: number;
};

export function planBasics(input: {
  /** The chapter's waiting questions with fresh steps, newest miss first. */
  missed: readonly MissedQuestion[];
  /** The chapter's basics, most used first. */
  common: readonly CommonBasic[];
  /** Check ids the student got right lately. */
  known: ReadonlySet<string>;
}): BasicsPlan | null {
  const own = new Map<string, Basic>();
  for (const q of input.missed) {
    q.set.steps.forEach((s, step) => {
      const id = s.check?.checkId;
      if (!s.check || !id || input.known.has(id)) return;
      const have = own.get(id);
      if (!have) own.set(id, { ...s.check, checkId: id, questionId: q.questionId, step, behind: [q.questionId] });
      else if (!have.behind.includes(q.questionId)) have.behind.push(q.questionId);
    });
  }
  if (own.size === 0) return null;
  // Sort is stable: ties keep the newest miss's basics first, in step order.
  const basics = [...own.values()].sort((a, b) => b.behind.length - a.behind.length).slice(0, BASICS_MAX);

  const taken = new Set(own.keys());
  for (const c of input.common) {
    if (basics.length >= BASICS_MAX) break;
    if (taken.has(c.checkId) || input.known.has(c.checkId)) continue;
    const step = c.set.steps.findIndex((s) => s.check?.checkId === c.checkId);
    const check = step < 0 ? null : c.set.steps[step].check;
    if (!check) continue;
    taken.add(c.checkId);
    basics.push({ ...check, checkId: c.checkId, questionId: c.questionId, step, behind: [] });
  }
  if (basics.length < BASICS_MIN) return null;

  const uses = (id: string) => basics.filter((b) => b.behind.includes(id)).length;
  let final = input.missed[0];
  for (const q of input.missed.slice(1)) {
    const more = uses(q.questionId) - uses(final.questionId);
    if (more > 0 || (more === 0 && q.mcq && !final.mcq)) final = q;
  }
  return { basics, finalQuestionId: final.questionId, topBehind: basics[0].behind.length };
}

export type BasicResult = "right" | "wrong" | "skip";

/** Offered once, on the third: the student knows these, so go to the question. */
export function canStopEarly(results: readonly BasicResult[], total: number): boolean {
  return results.length === EARLY_STOP && total > EARLY_STOP && results.every((r) => r === "right");
}

/** The line above "Practise the basics" on the chapter's page in Fix your mistakes. */
export function basicsIntro(topBehind: number, total: number): string {
  if (topBehind < 2) {
    return total === 1
      ? "Practise the basics behind this mistake first, then try the question again."
      : "Practise the basics behind these mistakes first, then try a question you missed.";
  }
  const share =
    topBehind < total ? `${topBehind} of these ${total} mistakes` : total === 2 ? "both of these mistakes" : `all ${total} of these mistakes`;
  return `One basic idea is behind ${share}. Practise the basics first, then try a question you missed.`;
}

export function behindLine(behind: number): string {
  return behind > 0 ? `Behind ${behind} of your mistakes` : "Common in this chapter";
}

/** The end screen's count; null when every basic was skipped. */
export function summaryLine(results: readonly BasicResult[]): string | null {
  const answered = results.filter((r) => r !== "skip").length;
  if (answered === 0) return null;
  return `You got ${results.filter((r) => r === "right").length} of ${answered} ${answered === 1 ? "basic" : "basics"} right.`;
}

/** How many mistakes still waiting a basic is behind, once the last question is fixed. */
export function stillBehind(behind: readonly string[], fixedId: string | null): number {
  return behind.filter((id) => id !== fixedId).length;
}

/** The set's address for one chapter. */
export function basicsHref(chapterId: string): string {
  return `/drill/basics?chapter=${chapterId}`;
}

/** What V says about it, in its /review line (lib/chat/facts.ts). */
export const BASICS_V_FACT =
  "On a chapter's page there, Practise the basics (where the chapter has step-by-step solutions) asks up to 5 short questions on the ideas behind that student's mistakes, the one behind the most mistakes first, with a reason for each wrong pick, then gives back one question they missed. The short questions use none of the free questions; the last one counts as in Fix your mistakes.";
