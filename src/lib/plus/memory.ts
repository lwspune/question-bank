/**
 * What V+ remembers out loud (0405): the last lesson, the step that caught
 * them, a habit in how questions go wrong, and what has become theirs. Every
 * line comes from stored taps; when there is nothing to say it says nothing.
 *
 * Pure. Spec: tests/plus-memory.test.ts.
 */
import { istDayKey } from "@/lib/email/dueNudge";
import { lessonEnd, type PlusEvent, type PlusLesson, type Reason } from "./session";
import { tapsOn, type Teaching } from "./teach/core";

/** A finished lesson. `tripped`: the question of the teaching step they missed. */
export type Past = { lesson: PlusLesson; events: readonly PlusEvent[]; tripped: string | null };

const dayNo = (at: string | Date) => Math.floor(Date.parse(`${istDayKey(new Date(at))}T00:00:00Z`) / 86_400_000);
const say = (at: string, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-GB", { ...o, timeZone: "Asia/Kolkata" }).format(new Date(at));
/** Days away after which V+ says so. */
const AWAY = 5;
const HABIT_LESSONS = 5;
const MOST = 4;

export function dayWords(at: string, now: Date): string {
  const ago = dayNo(now) - dayNo(at);
  if (ago <= 0) return "Earlier today";
  if (ago === 1) return "Yesterday";
  return `On ${ago < 7 ? say(at, { weekday: "long" }) : say(at, { day: "numeric", month: "long" })}`;
}

/** The step missed twice, else the last one missed once. */
export function trippedOn(t: Teaching, events: readonly PlusEvent[]): string | null {
  const missed = t.steps.map((s, i) => ({ ask: s.ask, n: tapsOn(events, i).filter((p) => p !== s.right).length }));
  return (missed.find((m) => m.n > 1) ?? missed.findLast((m) => m.n === 1))?.ask ?? null;
}

const HABIT: Record<Reason, string> = {
  start: "More than once now, the hard part was the first step. Before you look at the options, say what you are asked for.",
  formula: "More than once now, it was the formula that was missing. Write it down first, before any number.",
  slip: "More than once now, the idea was right and the working slipped. Write one line more than you think you need.",
  misread: "More than once now, the question was read wrongly. Read its last line twice before you start.",
  guessed: "More than once now, it was a guess. When you are not sure, skip it: that tells me more than a guess does.",
};

/** The reason they gave most, over the last five lessons. `past`: newest first. */
export function habit(past: readonly Past[]): string | null {
  const n = new Map<Reason, number>();
  for (const e of past.slice(0, HABIT_LESSONS).flatMap((p) => p.events)) if (e.kind === "how" && e.reason) n.set(e.reason, (n.get(e.reason) ?? 0) + 1);
  const [first, second] = [...n].sort((a, b) => b[1] - a[1]);
  return first && first[1] >= 2 && first[1] > (second?.[1] ?? 0) ? HABIT[first[0]] : null;
}

function result(right: number, total: number): string {
  if (total === 0) return "";
  if (right === total) return ` You got ${total === 1 ? "the new question" : total === 2 ? "both new questions" : `all ${total} new questions`} right first time.`;
  if (right > 0) return ` You got ${right} of ${total} new questions right first time.`;
  return ` ${total === 1 ? "The new question" : total === 2 ? "Both new questions" : `All ${total} new questions`} took more than one try.`;
}

export type MemoryInput = {
  /** Finished lessons, newest first. */
  past: readonly Past[];
  name: (idea: string) => string;
  now: Date;
  /** Ideas asked again at the start of today's lesson. */
  back: readonly string[];
  /** Ideas worked on, and how many of those are known now. */
  worked: number;
  yours: number;
};

export function memoryLines({ past, name, now, back, worked, yours }: MemoryInput): string[] {
  const [last] = past;
  if (!last?.lesson.finishedAt) return [];
  const idea = last.lesson.gap ?? last.lesson.idea;
  const end = lessonEnd(last.lesson, last.events);
  const away = dayNo(now) - dayNo(last.lesson.finishedAt);
  const out: string[] = [];
  if (away >= AWAY) out.push(`It has been ${away} days. We carry on from where you are.`);
  out.push(`${dayWords(last.lesson.finishedAt, now)} we worked on this: ${name(idea)}.${result(end.right, end.total)}`);
  if (last.tripped) out.push(`One step caught you there: ${last.tripped}`);
  if (back.includes(idea)) out.push("So that is where we start today.");
  const h = habit(past);
  if (h) out.push(h);
  if (yours > 0) out.push(worked === 1 ? "The idea we worked on is yours now." : `${yours} of the ${worked} ideas we worked on ${yours === 1 ? "is" : "are"} yours now.`);
  return out.slice(0, MOST);
}

const SAID: Record<Reason, string> = {
  start: "You said you did not know how to start.",
  formula: "You said you were not sure of the formula.",
  slip: "You said it was a slip in the working.",
  misread: "You said you read the question wrongly.",
  guessed: "You said you were guessing.",
};

/** An idea asked again. `then`: the lesson it was worked on in, when there was one. */
export function recallLine(name: string, then: Past | null, now: Date): string {
  if (!then?.lesson.finishedAt) return `Before anything new: did this stay? ${name}.`;
  const how = then.events.findLast((e) => e.kind === "how" && e.reason)?.reason;
  return `${dayWords(then.lesson.finishedAt, now)} we worked on this: ${name}.${how ? ` ${SAID[how]}` : ""} Did it stay?`;
}
