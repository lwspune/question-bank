/**
 * V+ (0402): what it believes about one idea, from the student's own answers.
 *
 * An idea is a notes concept ("subtopic/concept"), and an MHT-CET question is
 * tagged with one of them, so an answer is about one idea.
 *
 * Two rules carry the rest:
 *  - Right after a wrong try in the same sitting is a GUESS. There are only
 *    four options, and students who tap through them end on the right one.
 *  - KNOWS means a question never met before, right first time, on a later day
 *    than the first answer on the idea, and not on a day it was missed or had
 *    a lesson. Anything less is what was just read.
 *
 * Pure. Spec: tests/plus-ideas.test.ts.
 */
import { istDayKey } from "@/lib/email/dueNudge";

export type IdeaState = "knows" | "fading" | "shaky" | "guessed" | "missing" | "unseen";

export type Evidence =
  /** `correct` null: the solution was seen, nothing was answered. */
  | { kind: "question"; questionId: string; at: string; correct: boolean | null }
  /** A quick check on the idea itself; null = skipped, which is "I do not know". */
  | { kind: "check"; at: string; correct: boolean | null };

/** Answers to one question closer than this are one sitting. */
export const SITTING_MS = 30 * 60_000;
/** Days an idea stays known after its first, second and later proofs. */
export const HOLD_DAYS = [7, 21, 45] as const;

type Result = "first" | "retry" | "wrong";
export type Moment = { kind: Evidence["kind"]; questionId: string | null; at: string; result: Result; /** Never met before. */ fresh: boolean };

export type IdeaReading = {
  state: IdeaState;
  /** Questions met for the first time, and how many of those were right first time. */
  firstTry: { right: number; total: number };
  /** Sittings where a right answer came after a wrong one. */
  quickRetries: number;
  /** The last answer was right first time. */
  lastRight: boolean;
  lastAt: string | null;
  why: string;
};

const dayNumber = (at: string | Date) => Math.floor(Date.parse(`${istDayKey(new Date(at))}T00:00:00Z`) / 86_400_000);

/** Each sitting on a question, and each quick check, as one result, oldest first. */
export function moments(evidence: readonly Evidence[]): Moment[] {
  const sorted = [...evidence].sort((a, b) => Date.parse(a.at) - Date.parse(b.at));
  const out: Moment[] = [];
  const met = new Set<string>();
  const open = new Map<string, { m: Moment; last: number }>();
  for (const e of sorted) {
    if (e.kind === "check") {
      out.push({ kind: "check", questionId: null, at: e.at, result: e.correct === true ? "first" : "wrong", fresh: false });
      continue;
    }
    const fresh = !met.has(e.questionId);
    met.add(e.questionId);
    if (e.correct === null) continue;
    const t = Date.parse(e.at);
    const sitting = open.get(e.questionId);
    if (sitting && t - sitting.last <= SITTING_MS) {
      sitting.last = t;
      sitting.m.at = e.at;
      if (e.correct && sitting.m.result === "wrong") sitting.m.result = "retry";
      continue;
    }
    const m: Moment = { kind: "question", questionId: e.questionId, at: e.at, result: e.correct ? "first" : "wrong", fresh };
    out.push(m);
    open.set(e.questionId, { m, last: t });
  }
  // A sitting is placed where it ended.
  return out.sort((a, b) => Date.parse(a.at) - Date.parse(b.at));
}

/** `lessons`: when V+ had a lesson on the idea. */
export function readIdea(evidence: readonly Evidence[], now: Date, lessons: readonly string[] = []): IdeaReading {
  const all = moments(evidence);
  const fresh = all.filter((m) => m.fresh);
  const last = all[all.length - 1] ?? null;
  const reading = {
    firstTry: { right: fresh.filter((m) => m.result === "first").length, total: fresh.length },
    quickRetries: all.filter((m) => m.result === "retry").length,
    lastRight: last?.result === "first",
    lastAt: last?.at ?? null,
  };
  return { ...reading, state: stateOf(all, now, new Set(lessons.map(dayNumber))), why: whyOf(last, reading.firstTry) };
}

function stateOf(all: readonly Moment[], now: Date, lessonDays: ReadonlySet<number>): IdeaState {
  const last = all[all.length - 1];
  if (!last) return "unseen";
  if (last.result === "retry") return "guessed";
  if (last.result === "wrong") {
    if (last.kind === "check") return "missing";
    const wrong = new Set(all.slice(-3).filter((m) => m.kind === "question" && m.result === "wrong").map((m) => m.questionId));
    return wrong.size >= 2 ? "missing" : "shaky";
  }
  /** The last day a right answer proves nothing: the first one, then each day with a miss. */
  let from = dayNumber(all[0].at);
  let proofs = 0;
  let provedOn = 0;
  for (const m of all) {
    const day = dayNumber(m.at);
    if (m.result !== "first") {
      proofs = 0;
      from = day;
    } else if (m.fresh && day > from && !lessonDays.has(day)) {
      proofs += 1;
      from = day;
      provedOn = day;
    }
  }
  if (proofs === 0) return "shaky";
  return dayNumber(now) - provedOn > HOLD_DAYS[Math.min(proofs, HOLD_DAYS.length) - 1] ? "fading" : "knows";
}

const shortDay = (at: string) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" }).format(new Date(at));

function whyOf(last: Moment | null, firstTry: { right: number; total: number }): string {
  if (!last) return "No answers on this yet.";
  const count = firstTry.total > 0 ? `Right first time on ${firstTry.right} of ${firstTry.total} ${firstTry.total === 1 ? "question" : "questions"}. ` : "";
  const how =
    last.kind === "check"
      ? `Quick question on it ${last.result === "first" ? "right" : "wrong"}`
      : { first: "Last one right first time", retry: "Last one right only after a wrong try", wrong: "Last one wrong" }[last.result];
  return `${count}${how}, ${shortDay(last.at)}.`;
}
