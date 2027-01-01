/**
 * V+ teaches one idea in 3 or 4 short messages (owner, 2027-01-01): one small
 * thing said, one quick question on it, then the next. The page of notes it
 * replaces sits behind a link. A wrong tap gets the reason that answer is
 * wrong and the same thing said more simply, then one more try.
 *
 * Written in advance, idea by idea, and checked against our notes, so it costs
 * nothing and works when the AI is off. An idea with none written shows its note.
 *
 * Pure. Spec: tests/plus-teach.test.ts.
 */
import type { PlusEvent } from "../session";

export type TeachOption = { text: string; /** Why it is wrong; null on the right one. */ why: string | null };
export type TeachStep = {
  say: string;
  /** A drawing from numbers (lib/visuals/figure). */
  figure: unknown;
  ask: string;
  options: TeachOption[];
  right: number;
  /** Said after a wrong tap. */
  simpler: string;
};
export type Teaching = { steps: TeachStep[]; /** The one line to take away. */ keep: string };

/** Three options: one wrong, one more try, and the third is the answer. */
export const TEACH_TRIES = 2;
export const TEACH_LABELS = ["A", "B", "C"] as const;

/** Short forms for the lesson files: $..$ is maths, and inside it @a is a vector, @{AB} one from A to B, #i a unit vector. */
export function maths(s: string): string {
  return s.replace(/\$([^$]+)\$/g, (_, m: string) => `\\(${m.replace(/@\{([A-Z]+)\}/g, "\\overrightarrow{$1}").replace(/@([A-Za-z])/g, "\\vec{$1}").replace(/#([a-z])/g, "\\hat{$1}")}\\)`);
}

/** The right answer's place, the same on every visit. */
function placeOf(ask: string): number {
  let h = 7;
  for (const c of ask) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return (h >>> 5) % 3;
}

type Wrong = readonly [text: string, why: string];
export function step(say: string, ask: string, right: string, wrong: readonly [Wrong, Wrong], simpler: string, figure?: unknown): TeachStep {
  const options: TeachOption[] = wrong.map(([text, why]) => ({ text: maths(text), why: maths(why) }));
  const at = placeOf(ask);
  options.splice(at, 0, { text: maths(right), why: null });
  return { say: maths(say), figure: figure ?? null, ask: maths(ask), options, right: at, simpler: maths(simpler) };
}
export const teaching = (keep: string, ...steps: TeachStep[]): Teaching => ({ steps, keep: maths(keep) });

/** The options tapped on one step, in order. */
export const tapsOn = (events: readonly PlusEvent[], at: number): number[] =>
  events.flatMap((e) => (e.kind === "teach" && e.step === at && e.label ? [TEACH_LABELS.indexOf(e.label as (typeof TEACH_LABELS)[number])] : []));

export const stepDone = (s: TeachStep, taps: readonly number[]): boolean => taps.includes(s.right) || taps.length >= TEACH_TRIES;

/** The step they are on; the number of steps when all are done. */
export function teachAt(t: Teaching, events: readonly PlusEvent[]): number {
  const at = t.steps.findIndex((s, i) => !stepDone(s, tapsOn(events, i)));
  return at < 0 ? t.steps.length : at;
}

/** What they have read so far and where it did not land, for the AI when they say they do not get it. */
export function teachText(t: Teaching, events: readonly PlusEvent[]): string {
  return t.steps
    .slice(0, teachAt(t, events) + 1)
    .map((s, i) => {
      const missed = tapsOn(events, i).filter((p) => p !== s.right);
      return `${i + 1}. ${s.say}\nAsked: ${s.ask} Right: ${s.options[s.right].text}${missed.length ? ` They first said: ${missed.map((p) => s.options[p].text).join(", then ")}` : ""}`;
    })
    .join("\n");
}
