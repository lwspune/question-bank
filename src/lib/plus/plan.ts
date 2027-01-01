/**
 * V+'s plan to the exam (0405). One new idea a lesson, one lesson a day they
 * said they can study, the most useful ideas first: the same order V+ takes
 * them in (pick.ts), so the plan and the lessons never disagree. The last
 * three weeks open nothing new.
 *
 * Worked out from today each time. Days missed therefore never pile up: the
 * weeks left hold fewer ideas, and the ones worth the least fall out.
 *
 * Pure. Spec: tests/plus-plan.test.ts.
 */
import { istDayKey } from "@/lib/email/dueNudge";
import { daysUntilIst } from "@/lib/exam/calendar";
import { openCards, type IdeaCard } from "./pick";

export const REVISE_DAYS = 21;

const DAY_MS = 86_400_000;
const utc = (day: string) => Date.parse(`${day}T00:00:00Z`);
const shift = (day: string, by: number) => new Date(utc(day) + by * DAY_MS).toISOString().slice(0, 10);

/** The Monday of that India week. */
export function mondayOf(at: Date): string {
  const day = istDayKey(at);
  return shift(day, -((new Date(utc(day)).getUTCDay() + 6) % 7));
}

const daysTo = (examOn: string | null, now: Date) => {
  const n = examOn ? daysUntilIst(examOn, now) : NaN;
  return n >= 0 ? n : null;
};
export const revising = (examOn: string | null, now: Date): boolean => {
  const n = daysTo(examOn, now);
  return n !== null && n <= REVISE_DAYS;
};

export type Plan = {
  days: number;
  daysLeft: number | null;
  revise: boolean;
  /** Lessons finished since Monday. */
  done: number;
  /** Lessons short last week, when V+ was already in use before it. */
  missed: number;
  thisWeek: IdeaCard[];
  /** Each week after this one, up to revision. */
  later: IdeaCard[][];
  fits: number;
  /** Open ideas there is no lesson for. */
  leftOut: number;
};

export function planTo(o: { cards: readonly IdeaCard[]; now: Date; examOn: string | null; days: number; /** When each lesson ended. */ finished: readonly string[] }): Plan {
  const { now, days } = o;
  const today = istDayKey(now);
  const monday = mondayOf(now);
  const before = shift(monday, -7);
  const ended = o.finished.map((f) => istDayKey(new Date(f)));
  const done = ended.filter((d) => d >= monday).length;
  const daysLeft = daysTo(o.examOn, now);
  const revise = revising(o.examOn, now);
  const open = openCards(o.cards, now, revise);

  /** The first day with nothing new: revision, or the exam itself. */
  const stop = daysLeft === null ? null : shift(o.examOn!, revise ? 0 : -REVISE_DAYS);
  const room = (from: string, sunday: string) => Math.max(0, Math.round(((stop && stop <= sunday ? utc(stop) : utc(shift(sunday, 1))) - utc(from)) / DAY_MS));
  let at = 0;
  const take = (n: number) => open.slice(at, (at += Math.max(0, n)));
  const thisWeek = take(Math.min(days - done, room(ended.includes(today) ? shift(today, 1) : today, shift(monday, 6))));
  const later: IdeaCard[][] = [];
  if (stop && !revise) for (let m = shift(monday, 7); m < stop && at < open.length; m = shift(m, 7)) later.push(take(Math.min(days, room(m, shift(m, 6)))));

  return {
    days,
    daysLeft,
    revise,
    done,
    missed: ended.some((d) => d < before) ? Math.max(0, days - ended.filter((d) => d >= before && d < monday).length) : 0,
    thisWeek,
    later,
    fits: Math.min(at, open.length),
    leftOut: stop && !revise ? Math.max(0, open.length - at) : 0,
  };
}

export function weeksWords(daysLeft: number): string {
  if (daysLeft === 0) return "Your exam is today.";
  if (daysLeft < 14) return `${daysLeft} ${daysLeft === 1 ? "day" : "days"} to your exam.`;
  return `${Math.round(daysLeft / 7)} weeks to your exam.`;
}

/** What it says about the week. */
export function planLines(p: Plan): string[] {
  const out = [`${p.done} of ${p.days} ${p.days === 1 ? "lesson" : "lessons"} done this week.${p.daysLeft === null ? "" : ` ${weeksWords(p.daysLeft)}`}`];
  const cut = Math.min(p.missed, p.leftOut);
  if (cut > 0) out.push(`Last week had ${p.days - p.missed} of ${p.days} lessons. This week is no heavier for it: I took out the ${cut === 1 ? "idea" : `${cut} ideas`} worth the least.`);
  if (p.revise) out.push("From here we open nothing new. We go back over what is not firm yet, and you sit one full mock test a week.");
  return out;
}
