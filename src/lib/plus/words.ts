/** V+ (0402): what it says, and the owner's weekly measures. Pure. Spec: tests/plus-words.test.ts. */
import { istDayKey } from "@/lib/email/dueNudge";
import { moments, type Evidence, type IdeaState } from "./ideas";
import type { Reason } from "./session";

export { PLUS_PATH } from "./path";
export const PLAN_PATH = "/plus/plan";

/** Under an idea they put in the plan themselves (0408). */
export const ASKED_LINE = "You asked for this one.";

export const STATE_LABEL: Record<IdeaState, string> = {
  knows: "You know it",
  fading: "Getting old",
  shaky: "Not sure yet",
  guessed: "Guessed",
  missing: "Missing",
  unseen: "Not tried",
};

/** A notes heading in V+'s own voice: its spaced long dash is a colon. */
export const plainName = (name: string): string => name.replace(/\s+[\u2013\u2014]\s+/g, ": ");

export function marksLine(marks: number): string {
  if (marks >= 0.75) return `It carries about ${Math.round(marks)} ${Math.round(marks) === 1 ? "mark" : "marks"} in every paper.`;
  if (marks >= 0.1) return `It carries about 1 mark in every ${Math.round(1 / marks)} papers.`;
  return "It comes now and then.";
}

export function todayLine(state: IdeaState, lastRight: boolean): string {
  if (state === "shaky") return lastRight ? "You got it right. Now I want to be sure it stays." : "You got it wrong last time.";
  return {
    guessed: "Last time you got there only after trying other options first.",
    missing: "You have missed it more than once.",
    fading: "You knew this one. It has been a while.",
    unseen: "You have not tried this one yet.",
    knows: "You know this one.",
  }[state];
}

/** V's answer to "how did you get there?", above the solution. */
export function afterHow(reason: Reason): string {
  return {
    start: "Then the first step is what we work on. Read how this one begins, and stop there for a moment.",
    formula: "Good, now we know what to fix. Look at which formula this one needs, and why.",
    slip: "So the idea is there. Find the line where your working and this one part ways.",
    misread: "It happens to everyone. Read the question once more, then see what it was really asking.",
    guessed: "Thank you for saying so. A guess tells us nothing, so let us see how it is really done.",
  }[reason];
}

const MINUTES = { recall: 2, check: 0.7, teach: 3, tries: 6 };
export function minutesFor(o: { recall: number; checks: number }): number {
  return Math.round(o.recall * MINUTES.recall + o.checks * MINUTES.check + MINUTES.teach + MINUTES.tries);
}

export type Week = { /** Its Monday, India time. */ week: string; right: number; total: number; retries: number };

/** `byIdea`: each idea's evidence. */
export function weekly(byIdea: readonly (readonly Evidence[])[]): Week[] {
  const out = new Map<string, Week>();
  for (const m of byIdea.flatMap(moments)) {
    if (m.kind !== "question") continue;
    const d = new Date(`${istDayKey(new Date(m.at))}T00:00:00Z`);
    d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
    const week = d.toISOString().slice(0, 10);
    const row = out.get(week) ?? { week, right: 0, total: 0, retries: 0 };
    out.set(week, row);
    if (m.fresh) row.total += 1;
    if (m.fresh && m.result === "first") row.right += 1;
    if (m.result === "retry") row.retries += 1;
  }
  return [...out.values()].sort((a, b) => (a.week < b.week ? -1 : 1));
}
