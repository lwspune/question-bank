/**
 * "Can I check your basics?" in V's chat (owner, 2026-12-30, switch
 * chat_settings.basics_check, migration 0398). After a wrong answer V's window
 * asks "How did you get it?" (lib/chat/askFirst). Then, where the question has
 * step-by-step checks (lib/steps), V offers three quick questions on the ideas
 * behind it, names the topic to learn, puts it in Back to basics on Home
 * (back.ts), and the explanation follows by itself.
 *
 *  - The three are shared step checks: the question's own first, then the same
 *    idea, then the same notes topic. Never one that belongs to a question
 *    alone, and never a filler from elsewhere in the chapter.
 *  - No extra AI call: V's one reply holds the slip and the explanation, and
 *    the window keeps the explanation back until the check ends (splitHeld).
 *  - The verdict is written here, from the picks, never by V.
 *
 * Pure; the browser imports it. Spec: tests/basics-check.test.ts.
 */
import { CHECK_SKIP } from "@/lib/chat/checkLine";
import { replyParts } from "@/lib/chat/stepChips";
import type { ChatSettings } from "@/lib/chat/settings";
import { parseCheck, type StepSet } from "@/lib/steps/core";
import type { Basic, CommonBasic } from "./plan";

export const BASICS_CHECK_SIZE = 3;
export const BASICS_OFFER_LINE = "Can I check your basics? 3 quick questions, then I'll explain.";
export const BASICS_BUTTONS = { yes: "Yes, check", no: "Not now", stop: "Stop and explain", learn: "Learn it now" } as const;

/** Its own switch, and the ones it stands on: the question before it, and the picks' route. */
export function basicsCheckOn(
  s: Pick<ChatSettings, "aiEnabled" | "explainEnabled" | "askFirst" | "stepByStep" | "basicsCheck">
): boolean {
  return s.aiEnabled && s.explainEnabled && s.askFirst && s.stepByStep && s.basicsCheck;
}

const topicOf = (concept: string) => concept.split("/")[0];

/** The notes topics a question's checks teach, in step order. */
export function subtopicsOf(set: StepSet): string[] {
  return [...new Set(set.steps.flatMap((s) => (s.check?.concept ? [topicOf(s.check.concept)] : [])))];
}

/** The three to ask, or null when there are not three. */
export function pickThree(input: {
  own: { questionId: string; set: StepSet };
  /** Shared checks of the same notes topics, most used first, each with a question that carries it. */
  siblings: readonly CommonBasic[];
  /** Check ids not to ask: right in the last week, or answered today. */
  skip: ReadonlySet<string>;
}): Basic[] | null {
  const { own, skip } = input;
  const taken = new Set<string>();
  const out: Basic[] = [];
  const add = (questionId: string, set: StepSet, step: number, behind: string[]) => {
    const check = set.steps[step]?.check;
    if (!check?.checkId || skip.has(check.checkId) || taken.has(check.checkId)) return;
    taken.add(check.checkId);
    out.push({ ...check, checkId: check.checkId, questionId, step, behind });
  };
  own.set.steps.forEach((_, step) => add(own.questionId, own.set, step, [own.questionId]));

  const ideas = new Set(own.set.steps.flatMap((s) => (s.check?.concept ? [s.check.concept] : [])));
  const found = input.siblings.map((s) => ({ ...s, step: s.set.steps.findIndex((x) => x.check?.checkId === s.checkId) }));
  const sameIdea = (s: (typeof found)[number]) => ideas.has(s.set.steps[s.step]?.check?.concept ?? "");
  for (const s of [...found.filter(sameIdea), ...found.filter((x) => !sameIdea(x))]) add(s.questionId, s.set, s.step, []);
  return out.length >= BASICS_CHECK_SIZE ? out.slice(0, BASICS_CHECK_SIZE) : null;
}

const words = (text: string) => text.trim().split(/\s+/).filter(Boolean);
/** Longer than this, it is working that mentions a mistake, not a shrug. */
const CARELESS_MAX_WORDS = 10;
const CARELESS_RE =
  /\b(mis-?\s?click(ed)?|silly (mistake|error)|careless(ly| mistake)?|by mistake|mistakenly|typo|galti se|wrong (button|option)|(clicked|pressed|tapped|marked) (the )?wrong)\b/i;

/** A slip of the finger or the eye: there is nothing to check, so V just explains. */
export function isCareless(text: string): boolean {
  return words(text).length <= CARELESS_MAX_WORDS && CARELESS_RE.test(text);
}

const EXPLAIN_RE = /^(please |pls |plz |just )*(explain|solve|solution|full solution|answer|samjha|bata)/i;

/** Typed instead of tapping Just explain. */
export function wantsExplanation(text: string): boolean {
  return words(text).length <= 5 && EXPLAIN_RE.test(text.trim());
}

export const DECLINE_DAYS = 7;
/** How the offer was answered: "yes" or "no", with its time. */
export type OfferAnswer = { action: string; at: string };

/** Two Not now in a row: no offer until a week after the second. */
export function declinedLately(answers: readonly OfferAnswer[], now: Date): boolean {
  const [last, before] = [...answers].sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
  if (last?.action !== "no" || before?.action !== "no") return false;
  return now.getTime() - Date.parse(last.at) < DECLINE_DAYS * 86_400_000;
}

const YES_RE = /^(yes|yeah|yep|ya|y|ok|okay|sure|haan|han|haa|ha|ji|start|check)([\s,]+(check|please|pls|sure|v))*[.!]*$/i;
const NO_RE = /^(no|nope|nah|n|nahi|nahin|not now|later|skip)([\s,]+(thanks|thank you|now|v))*[.!]*$/i;

/** The offer answered by typing instead of tapping; null for any other message. */
export function offerAnswer(text: string): "yes" | "no" | null {
  const t = text.trim();
  return YES_RE.test(t) ? "yes" : NO_RE.test(t) ? "no" : null;
}

/** V's reply in two: what shows before the check, and what waits behind it. */
export function splitHeld(reply: string): { head: string; rest: string } {
  const text = reply.trim();
  const parts = replyParts(text);
  const head = parts ? parts.intro : (text.split(/\n\s*\n/)[0] ?? "").trim();
  const rest = head && text.startsWith(head) ? text.slice(head.length).trim() : "";
  return rest ? { head, rest } : { head: "", rest: text };
}

/** A check's topic in words: its concept card's title, or the slug spelled out. */
export function conceptLabel(concept: string, name: string | null): string {
  if (name) return name;
  const slug = (concept.split("/")[1] ?? concept).replace(/-/g, " ");
  return slug.charAt(0).toUpperCase() + slug.slice(1);
}

export type VerdictRow = { concept: string; name: string; result: "right" | "wrong" };
export type Verdict = {
  line: string;
  /** Whether to say it is on Home, for one topic or several; null when it is not. */
  added: "one" | "many" | null;
  rows: VerdictRow[];
  /** The first topic to learn (Learn it now). */
  learn: string | null;
};

function listOf(names: readonly string[]): string {
  return names.length < 2 ? (names[0] ?? "") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

/** What V says after the check; null when nothing was answered. `picks` may be shorter than the set (stopped). */
export function verdictOf(basics: readonly Basic[], picks: readonly number[], saved: boolean): Verdict | null {
  const answered = picks.flatMap((p, i) => (p === CHECK_SKIP || !basics[i] ? [] : [{ basic: basics[i], right: p === basics[i].right }]));
  if (answered.length === 0) return null;
  const byTopic = new Map<string, VerdictRow>();
  for (const { basic, right } of answered) {
    const concept = basic.concept ?? basic.checkId;
    const row = byTopic.get(concept);
    if (!row) byTopic.set(concept, { concept, name: conceptLabel(concept, basic.conceptName), result: right ? "right" : "wrong" });
    else if (!right) row.result = "wrong";
  }
  const all = [...byTopic.values()];
  const weak = all.filter((r) => r.result === "wrong");
  const rows = [...weak, ...all.filter((r) => r.result === "right")];
  if (weak.length === 0) {
    return {
      line:
        answered.length === basics.length
          ? "You know the basics behind this one. The gap is in using them here, so watch the steps."
          : `You got ${answered.length} of ${answered.length} right.`,
      added: null,
      rows,
      learn: null,
    };
  }
  return {
    line: `I think you need to learn ${weak.length === 1 ? "one topic" : `${weak.length} topics`}: ${listOf(weak.map((w) => w.name))}.`,
    added: saved ? (weak.length === 1 ? "one" : "many") : null,
    rows,
    learn: weak[0].concept,
  };
}

/** What V is told of a check just finished, before it explains or answers a follow-up; null when none was answered. */
export function basicsNote(results: readonly { name: string; correct: boolean | null }[]): string | null {
  const names = (correct: boolean) => [...new Set(results.filter((r) => r.correct === correct).map((r) => r.name))].join("; ");
  const missed = names(false);
  const right = names(true);
  if (!missed && !right) return null;
  return `[Just now this window asked the student quick questions on the basics behind this question and told them the result.${missed ? ` Missed: ${missed}.` : ""}${right ? ` Right: ${right}.` : ""} Go slower where a missed idea is used. Do not repeat the result or ask them to check it again.]`;
}

/** The set as it comes back over the wire; null on anything else. */
export function parseBasicsSet(raw: unknown): Basic[] | null {
  if (!Array.isArray(raw) || raw.length !== BASICS_CHECK_SIZE) return null;
  const out: Basic[] = [];
  for (const r of raw) {
    const check = parseCheck(r);
    const { checkId, questionId, step, behind } = (r ?? {}) as Record<string, unknown>;
    if (!check || typeof checkId !== "string" || typeof questionId !== "string" || !Number.isInteger(step) || !Array.isArray(behind)) return null;
    out.push({ ...check, checkId, questionId, step: step as number, behind: behind.filter((b): b is string => typeof b === "string") });
  }
  return out;
}

/** What V is told while the switch is on (owner rule: V knows everything a student sees). */
export const BASICS_CHECK_V_FACT =
  `After "How did you get it?" the window may offer 3 free quick questions on the basics, name the topic to learn, then show your explanation (not for a week after two "${BASICS_BUTTONS.no}"). ` +
  `Back to basics on Home (/me/basics) lists missed ideas, each with a short read and questions; right on two different days, it leaves.`;
