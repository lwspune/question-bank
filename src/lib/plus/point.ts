/**
 * Where in a lesson a student writes to V+ (0407), and whether the answer is
 * still hidden there. The page names the step; what may be said about it is
 * decided here, from the stored answers, never by the page.
 *
 * Pure. Spec: tests/plus-point.test.ts.
 */
import { nextStep, questionStep, type PlusEvent, type PlusLesson } from "./session";
import { stepDone, tapsOn, teachAt, type Teaching } from "./teach/core";
import type { Moment } from "./tutor";

export type AskOn = { at: "check"; /** The step_checks row. */ ref: string } | { at: "teach"; /** The number of steps = the whole idea; 0 when none are written. */ step: number } | { at: "question"; ref: string };
export type Point = { moment: Moment; ref: string | null; step: number | null; open: boolean };

/** Null: the lesson is not there (another tab moved it on), or never was. */
export function pointOf(l: PlusLesson, events: readonly PlusEvent[], on: AskOn, teaching: Teaching | null): Point | null {
  if (on.at === "teach") {
    if (nextStep(l, events).step !== "teach" || on.step > (teaching ? teachAt(teaching, events) : 0)) return null;
    const s = teaching?.steps[on.step];
    return { moment: "teach", ref: null, step: on.step, open: s !== undefined && !stepDone(s, tapsOn(events, on.step)) };
  }
  if (on.at === "check") {
    if (!l.checks.some((c) => c.checkId === on.ref)) return null;
    return { moment: "check", ref: on.ref, step: null, open: !events.some((e) => e.kind === "check" && e.ref === on.ref) };
  }
  if (!l.questions.includes(on.ref) && !l.recall.some((r) => r.questionId === on.ref)) return null;
  const { status } = questionStep(on.ref, events);
  return { moment: status === "open" ? "try" : status === "how" ? "how" : "after", ref: on.ref, step: null, open: status !== "closed" };
}
