/**
 * What a student puts in V+'s plan, and takes out of it (0408, V_PLUS_SPEC.md
 * Stage 6). When they say they are stuck, V's window asks "Shall I put this in
 * your plan?"; nothing is added without their tap. Our code decides when to
 * ask, from their message, and which idea, from the question V explained or the
 * topic it looked up: no AI call of its own. When more than a few ideas could
 * be meant it does not ask.
 *
 * Pure. Spec: tests/plus-choice.test.ts.
 */
import type { ToolCallLog } from "@/lib/chat/anthropic";
import { conceptWords, holdsWords } from "@/lib/chat/conceptSearch";
import { isNotUnderstoodMessage } from "@/lib/chat/understood";
import type { IdeaCard } from "./pick";

export type Choice = "in" | "out";

export const PLAN_ASK = "Shall I put this in your plan?";
export const PLAN_ADD = "Put it in my plan";
/** Two taps take it out: the second says what goes with it. */
export const TAKE_OUT = "Take out";
export const PLAN_ADDED = "It is in your plan, ahead of the rest.";

const STUCK = [
  /\bstuck\b/i,
  /\b(?:i ?a?'?m|i am|so|very|really|getting|got|still) confused\b/i,
  /\bconfus(?:es|ing) (?:me|for me)\b/i,
  /\b(?:don'?t|do not|didn'?t|did not|can'?t|cannot|can not|couldn'?t|never) (?:really |even |ever )?(?:get\b(?! (?:the )?(?:option|answer|marks))|understand|understood|follow|figure|solve|do (?:this|these|it|them))/i,
  /\b(?:not able to|unable to) (?:understand|solve|do|get)\b/i,
  /\b(?:weak|bad|poor|not good|no good) (?:in|at|with)\b/i,
  /\bstruggl(?:e|ing) (?:in|with|at)\b/i,
  /\b(?:sama?jh?|samj|smjh|samaj)\w*\s+(?:me(?:i?n)?\s+)?(?:hi\s+)?(?:nahi+n?|nhi+|nai|ni)\b/i,
  /\b(?:nahi+n?|nhi+|nai)\s+(?:sama?jh?|aata|aati|aate|ata|ho raha|aa raha|ban raha)/i,
  /\b(?:sama?jat|kalat|kalala|samajla)\s+na(?:hi)?\b/i,
  /समझ\s*(?:में\s*)?नहीं|नहीं\s*(?:समझ|आता|आती)|समज(?:त|ल[ंेा])\s*नाही|कळ(?:त|ल[ंेा])\s*नाही/,
];

/** They say they are stuck, in their words (English, Hindi, Marathi) or by No under an explanation. */
export const isStuck = (message: string | null | undefined): boolean => !!message && (isNotUnderstoodMessage(message) || STUCK.some((r) => r.test(message)));

/** The topic V looked up for its reply, in V's own key words. */
export function topicOf(calls: readonly ToolCallLog[] | null | undefined): string | null {
  const topic = ((calls ?? []).findLast((c) => c.name === "explain_concept")?.input as { topic?: unknown } | null | undefined)?.topic;
  return typeof topic === "string" && topic.trim() ? topic : null;
}

/** More ideas than this on one topic: we cannot say which is meant. */
const MEANT_MAX = 3;

export function matchTopic(topic: string, rows: readonly { idea: string; name: string; topic: string }[]): string[] {
  const words = conceptWords(topic);
  if (words.length === 0) return [];
  const named = rows.filter((r) => holdsWords(words, r.name));
  const hit = named.length > 0 ? named : rows.filter((r) => holdsWords(words, `${r.name} ${r.topic}`));
  return hit.length <= MEANT_MAX ? hit.map((r) => r.idea) : [];
}

/** One put in is done with when a lesson on it has ended since; one taken out stays out. `ended`: when its lessons ended. */
export function liveChoice(c: { choice: Choice; at: string } | undefined, ended: readonly string[]): Choice | null {
  if (!c) return null;
  return c.choice === "in" && ended.some((e) => Date.parse(e) > Date.parse(c.at)) ? null : c.choice;
}

type Row = { idea: string; chapterId: string; chapter: string; card: IdeaCard };

/** What is out of the plan: a chapter by its name when all of it is. */
export function outGroups<T extends Row>(rows: readonly T[]): { chapters: { chapterId: string; chapter: string }[]; ideas: T[] } {
  const inside = new Set(rows.filter((r) => r.card.choice !== "out").map((r) => r.chapterId));
  const out = rows.filter((r) => r.card.choice === "out");
  const whole = new Map(out.filter((r) => !inside.has(r.chapterId)).map((r) => [r.chapterId, { chapterId: r.chapterId, chapter: r.chapter }]));
  return { chapters: [...whole.values()], ideas: out.filter((r) => inside.has(r.chapterId)) };
}
