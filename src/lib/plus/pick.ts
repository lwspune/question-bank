/**
 * V+ (0402): which idea it takes today, and which come back.
 *
 * Today's idea is the one worth the most marks for a minute of work:
 *   marks it carries in a paper x chance they would lose them x chance one
 *   lesson fixes it / minutes that takes.
 * The three tables below are judgements, not measurements; the owner's page
 * shows the outcome they lead to. Pure. Spec: tests/plus-pick.test.ts.
 */
import { istDayKey } from "@/lib/email/dueNudge";
import type { IdeaState } from "./ideas";

export type IdeaCard = {
  idea: string;
  chapterId: string;
  /** Marks it carries in one paper, on average. */
  marks: number;
  /** Questions on it the student has never met. */
  freshLeft: number;
  state: IdeaState;
  lastRight: boolean;
  lastAt: string | null;
  /** When V+ last had a lesson on it. */
  taughtAt: string | null;
  /** What the student said about it (0408, choice.ts): put it in the plan, or take it out. */
  choice?: "in" | "out" | null;
  choiceAt?: string | null;
};

/** MHT-CET: two marks a question in Maths, one in the other papers. */
export function marksAPaper(o: { subject: string; questions: number; papers: number }): number {
  return o.papers > 0 ? (o.questions / o.papers) * (o.subject === "Maths" ? 2 : 1) : 0;
}

const LOSE: Record<IdeaState, number> = { knows: 0, fading: 0.35, shaky: 0.6, guessed: 0.75, missing: 0.9, unseen: 0.5 };
/** Right first time, not yet proved on a later day. */
const LOSE_RIGHT = 0.3;
const FIXES: Record<IdeaState, number> = { knows: 0, fading: 0.8, shaky: 0.7, guessed: 0.6, missing: 0.5, unseen: 0.35 };
const MINUTES: Record<IdeaState, number> = { knows: 1, fading: 6, shaky: 12, guessed: 12, missing: 15, unseen: 15 };

/** New questions a lesson needs. */
export const FRESH_MIN = 2;
export const BACK_MAX = 2;

export function worth(c: IdeaCard): number {
  const lose = c.state === "shaky" && c.lastRight ? LOSE_RIGHT : LOSE[c.state];
  return (c.marks * lose * FIXES[c.state]) / MINUTES[c.state];
}

const day = (at: string | Date) => istDayKey(new Date(at));
const oldestFirst = (a: IdeaCard, b: IdeaCard) => Date.parse(a.lastAt ?? "1970-01-01") - Date.parse(b.lastAt ?? "1970-01-01") || (a.idea < b.idea ? -1 : 1);

/**
 * Every idea a lesson could be on, the one to take first at the top. One
 * taught and then answered right is not taught again: it comes back as a
 * question (dueBack). `revise`: the last weeks, when nothing new is opened
 * while something begun is not firm. One they put in the plan comes before all
 * of these, and one they took out is in none of them.
 */
export function openCards(cards: readonly IdeaCard[], now: Date, revise = false): IdeaCard[] {
  const wanted = cards.filter((c) => c.choice === "in").sort((a, b) => Date.parse(a.choiceAt ?? "") - Date.parse(b.choiceAt ?? "") || (a.idea < b.idea ? -1 : 1));
  const open = cards.filter((c) => !c.choice && worth(c) > 0 && c.freshLeft >= FRESH_MIN && !(c.taughtAt && (day(c.taughtAt) === day(now) || (c.state === "shaky" && c.lastRight))));
  const begun = revise ? open.filter((c) => c.state !== "unseen") : [];
  return [...wanted, ...(begun.length > 0 ? begun : open).sort((a, b) => worth(b) - worth(a) || oldestFirst(a, b))];
}

export const pickIdea = (cards: readonly IdeaCard[], now: Date, revise = false): IdeaCard | null => openCards(cards, now, revise)[0] ?? null;

/** Asked first in a lesson: did it stay? */
export function dueBack(cards: readonly IdeaCard[], now: Date): IdeaCard[] {
  return cards
    .filter((c) => !c.choice && c.freshLeft > 0 && (c.state === "fading" || (c.taughtAt !== null && c.state !== "knows" && day(c.taughtAt) < day(now))))
    .sort(oldestFirst)
    .slice(0, BACK_MAX);
}
