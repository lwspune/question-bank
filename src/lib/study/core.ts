/**
 * Study with V (owner, 2026-12-31, migration 0401): a guided lesson on one
 * chapter a student is weak in. V leads and the student taps:
 *
 *   Check     3 quick questions on the ideas behind their mistakes
 *   Learn     only the ideas they missed
 *   Practise  questions on those ideas, new to them, easier first
 *   Fix       one of their old mistakes again
 *
 * then, on a later day, one new question on what they learnt.
 *
 *  - Where the student is comes from their stored answers alone (lessonPart),
 *    so stopping, coming back or changing phones needs nothing saved.
 *  - "You can now do this" is said only after the last two graded questions on
 *    the idea were right. Marking your own written answer is not proof.
 *  - No AI call anywhere: the quick checks (lib/steps), the notes and the bank
 *    are all stored. A doubt typed to V counts as it always does.
 *
 * Pure. Reads: query.ts. Spec: tests/study-core.test.ts.
 */
import type { ChatSettings } from "@/lib/chat/settings";
import type { DueQuestion } from "@/lib/drill/select";
import { istDayKey } from "@/lib/email/dueNudge";
import { stepsEligible } from "@/lib/steps/core";
import { STUDY_PATH } from "./path";

export { STUDY_PATH };
export type Minutes = 10 | 20;

/** What each length holds, and how long each part takes. */
export const LESSON = {
  20: { checks: 3, ideas: 2, practice: 5, minutes: { check: 3, learn: 5, practise: 10, fix: 2 } },
  10: { checks: 3, ideas: 1, practice: 2, minutes: { check: 3, learn: 2, practise: 4, fix: 1 } },
} as const;

/** Fewer mistakes than this in a chapter is not a weak chapter. */
export const MIN_WAITING = 3;
/** Days tomorrow's question stays on Home. */
export const RECALL_DAYS = 3;
/** Days a lesson left halfway can be carried on. */
export const OPEN_DAYS = 7;
/** Written answers in one practice set, while other questions are left. */
const MAX_WRITTEN = 2;

/** The lesson's quick checks are kept by /api/steps/answer, which needs Step by step on. */
export function studyOn(s: Pick<ChatSettings, "stepByStep" | "studyLesson">): boolean {
  return s.stepByStep && s.studyLesson;
}

export function parseMinutes(v: unknown): Minutes {
  return v === 10 || v === "10" ? 10 : 20;
}

/** The questions a lesson counts toward today's free ones: its practice and the old mistake. */
export function questionsNeeded(m: Minutes): number {
  return LESSON[m].practice + 1;
}

/**
 * The longest lesson today's free questions leave room for, so one never stops
 * halfway. `left` null = no limit. Null = not even the short one.
 */
export function lengthThatFits(want: Minutes, left: number | null): Minutes | null {
  if (left === null || left >= questionsNeeded(want)) return want;
  return left >= questionsNeeded(10) ? 10 : null;
}

export type LessonCheck = { checkId: string; /** The question the pick is graded on. */ questionId: string; step: number; concept: string };
export type PracticeItem = { id: string; /** The missed idea it tests; null = from its topic or chapter. */ idea: string | null };

export type Lesson = {
  id: string;
  chapterId: string;
  minutes: Minutes;
  checks: LessonCheck[];
  /** Missed in the check; null until it is done. */
  ideas: string[] | null;
  practice: PracticeItem[];
  fixId: string | null;
  recallId: string | null;
  startedAt: string;
  learntAt: string | null;
  finishedAt: string | null;
};

export type Answered = { correct: boolean; /** The student marked their own written answer. */ marked: boolean };
export type LessonAnswers = {
  /** Check id -> right, wrong, or null for a skip. Since the lesson began. */
  checks: ReadonlyMap<string, boolean | null>;
  /** Question id -> its first answer since the lesson began. */
  questions: ReadonlyMap<string, Answered>;
};

export type LessonPart =
  | { part: "check"; at: number }
  /** The checks are done: the server picks the questions, then asks again. */
  | { part: "pick" }
  | { part: "learn" }
  | { part: "practise"; left: string[]; done: number; total: number }
  | { part: "fix"; id: string }
  | { part: "end" };

/** `servable`: the lesson's questions that can still be shown. One hidden since the start is passed over. */
export function lessonPart(l: Lesson, a: LessonAnswers, servable: ReadonlySet<string>): LessonPart {
  const at = l.checks.findIndex((c) => !a.checks.has(c.checkId));
  if (l.ideas === null) return at >= 0 ? { part: "check", at } : { part: "pick" };
  if (l.ideas.length > 0 && !l.learntAt) return { part: "learn" };
  const inSet = l.practice.filter((p) => a.questions.has(p.id) || servable.has(p.id));
  const left = inSet.filter((p) => !a.questions.has(p.id)).map((p) => p.id);
  if (left.length > 0) return { part: "practise", left, done: inSet.length - left.length, total: inSet.length };
  if (l.fixId && !a.questions.has(l.fixId) && servable.has(l.fixId)) return { part: "fix", id: l.fixId };
  return { part: "end" };
}

export function minutesLeft(l: Lesson, a: LessonAnswers, servable: ReadonlySet<string>): number {
  const m = LESSON[l.minutes].minutes;
  const now = lessonPart(l, a, servable);
  const total =
    now.part === "check"
      ? (m.check * (l.checks.length - now.at)) / l.checks.length + m.learn + m.practise + m.fix
      : now.part === "pick" || now.part === "learn"
        ? m.learn + m.practise + m.fix
        : now.part === "practise"
          ? (m.practise * now.left.length) / now.total + m.fix
          : m.fix;
  return Math.max(1, Math.round(total));
}

export type LessonLeft = { checks: number; learn: boolean; practice: number; fix: boolean };

export function lessonLeft(l: Lesson, a: LessonAnswers, servable: ReadonlySet<string>): LessonLeft {
  const now = lessonPart(l, a, servable);
  const early = now.part === "check" || now.part === "pick";
  return {
    checks: now.part === "check" ? l.checks.length - now.at : 0,
    learn: early || now.part === "learn",
    practice: early ? LESSON[l.minutes].practice : now.part === "learn" ? l.practice.length : now.part === "practise" ? now.left.length : 0,
    fix: now.part !== "end" && l.fixId !== null && !a.questions.has(l.fixId),
  };
}

/** "Left: 5 practice questions and 1 old mistake. About 12 minutes." */
export function leftLine(left: LessonLeft, minutes: number): string {
  const many = (n: number, one: string) => `${n} ${one}${n === 1 ? "" : "s"}`;
  const parts = [
    left.checks > 0 ? many(left.checks, "quick question") : null,
    left.learn ? "the ideas you miss" : null,
    left.practice > 0 ? many(left.practice, "practice question") : null,
    left.fix ? "1 old mistake" : null,
  ].filter((p): p is string => p !== null);
  const list = parts.length > 1 ? `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}` : parts[0];
  return `Left: ${list}. About ${many(minutes, "minute")}.`;
}

/** The idea a later day's question is on: the first missed, else the one practised. */
export function recallIdea(l: Pick<Lesson, "ideas" | "practice">): string | null {
  return l.ideas?.[0] ?? l.practice.find((p) => p.idea)?.idea ?? null;
}

/** The ideas to teach. A skip is "I don't know this", so it counts as missed. */
export function missedIdeas(checks: readonly LessonCheck[], picks: ReadonlyMap<string, boolean | null>, max: number): string[] {
  const missed = checks.filter((c) => picks.has(c.checkId) && picks.get(c.checkId) !== true).map((c) => c.concept);
  return [...new Set(missed)].slice(0, max);
}

export type Candidate = {
  id: string;
  /** 0 = uses the idea, 1 = its notes topic, 2 = the rest of the chapter. */
  rank: 0 | 1 | 2;
  idea: string | null;
  written: boolean;
  difficulty: string;
};

const HARDNESS: Record<string, number> = { EASY: 0, MODERATE: 1, HARD: 2 };

/** The practice set: on the ideas first, in turns, easier ones first. */
export function pickPractice(
  candidates: readonly Candidate[],
  o: { seen: ReadonlySet<string>; ideas: readonly string[]; size: number; not: readonly string[] }
): PracticeItem[] {
  const open = candidates.filter((c) => !o.seen.has(c.id) && !o.not.includes(c.id));
  const queues = o.ideas.map((idea) => open.filter((c) => c.rank === 0 && c.idea === idea));
  const turns: Candidate[] = [];
  for (let i = 0; queues.some((q) => i < q.length); i++) for (const q of queues) if (i < q.length) turns.push(q[i]);
  const order = [...turns, ...open.filter((c) => c.rank === 1), ...open.filter((c) => c.rank === 2 || (c.rank === 0 && !turns.includes(c)))];

  const out: Candidate[] = [];
  for (const c of order) {
    if (out.length >= o.size) break;
    if (c.written && out.filter((x) => x.written).length >= MAX_WRITTEN) continue;
    out.push(c);
  }
  for (const c of order) {
    if (out.length >= o.size) break;
    if (!out.includes(c)) out.push(c);
  }
  return out
    .map((c, i) => ({ c, i }))
    .sort((a, b) => (HARDNESS[a.c.difficulty] ?? 1) - (HARDNESS[b.c.difficulty] ?? 1) || a.i - b.i)
    .map(({ c }) => ({ id: c.id, idea: c.rank === 0 ? c.idea : null }));
}

/** A new question on the idea for a later day, one the server marks; null when there is none. */
export function pickRecall(candidates: readonly Candidate[], o: { used: ReadonlySet<string>; idea: string | null }): string | null {
  if (!o.idea) return null;
  return candidates.find((c) => c.rank === 0 && c.idea === o.idea && !c.written && !o.used.has(c.id))?.id ?? null;
}

export type LessonResult = {
  start: { right: number; total: number };
  practice: { right: number; total: number; /** How many the student marked themselves. */ marked: number };
  can: string[];
  weak: string[];
  fix: "fixed" | "waiting" | null;
};

export function lessonResult(l: Lesson, a: LessonAnswers): LessonResult {
  const done = l.practice.flatMap((p) => {
    const got = a.questions.get(p.id);
    return got ? [{ ...p, ...got }] : [];
  });
  const canDo = (idea: string) => {
    const graded = done.filter((d) => d.idea === idea && !d.marked);
    return graded.length >= 2 && graded.slice(-2).every((d) => d.correct);
  };
  const ideas = l.ideas ?? [];
  const fix = l.fixId ? a.questions.get(l.fixId) : undefined;
  return {
    start: { right: l.checks.filter((c) => a.checks.get(c.checkId) === true).length, total: l.checks.length },
    practice: { right: done.filter((d) => d.correct).length, total: done.length, marked: done.filter((d) => d.marked).length },
    can: ideas.filter(canDo),
    weak: ideas.filter((i) => !canDo(i)),
    fix: fix ? (fix.correct ? "fixed" : "waiting") : null,
  };
}

export type LessonChapter = { chapterId: string; chapter: string; place: string; waiting: number };

/** Chapters a lesson could be on, most mistakes waiting first. `examName`: the exam in focus on Home. */
export function rankLessonChapters(due: readonly DueQuestion[], examName: string | null): LessonChapter[] {
  const by = new Map<string, LessonChapter & { last: string }>();
  for (const q of due) {
    if (!q.chapterId || !stepsEligible(q.exam, q.subject) || (examName && q.exam !== examName)) continue;
    const have = by.get(q.chapterId);
    if (!have) by.set(q.chapterId, { chapterId: q.chapterId, chapter: q.chapter, place: q.place ?? "", waiting: 1, last: q.lastWrongAt });
    else {
      have.waiting += 1;
      if (q.lastWrongAt > have.last) have.last = q.lastWrongAt;
    }
  }
  return [...by.values()]
    .filter((c) => c.waiting >= MIN_WAITING)
    .sort((a, b) => b.waiting - a.waiting || (a.last < b.last ? 1 : a.last > b.last ? -1 : 0))
    .map(({ chapterId, chapter, place, waiting }) => ({ chapterId, chapter, place, waiting }));
}

const dayNumber = (d: Date) => Math.floor(Date.parse(`${istDayKey(d)}T00:00:00Z`) / 86_400_000);

export function recallDue(l: Pick<Lesson, "finishedAt" | "recallId">, answered: boolean, now: Date): boolean {
  if (!l.finishedAt || !l.recallId || answered) return false;
  const days = dayNumber(now) - dayNumber(new Date(l.finishedAt));
  return days >= 1 && days <= RECALL_DAYS;
}

export function studyHref(o: { chapterId?: string; minutes?: Minutes } = {}): string {
  const q = new URLSearchParams();
  if (o.chapterId) q.set("chapter", o.chapterId);
  if (o.minutes) q.set("minutes", String(o.minutes));
  return q.size > 0 ? `${STUDY_PATH}?${q}` : STUDY_PATH;
}

/** What Home shows, and V's button leads to. */
export type HomeStudy =
  | { kind: "carryOn"; chapter: string; minutes: number }
  | { kind: "recall"; chapter: string; idea: string | null }
  | { kind: "offer"; chapterId: string; chapter: string; place: string; waiting: number };

export function whyLine(waiting: number): string {
  return `You got ${waiting} questions wrong here, and they are still waiting.`;
}

/** What V is told (lib/chat/facts.ts), while the switch is on. */
export const STUDY_V_FACT =
  "/study: Study with V, a 10 or 20 minute lesson on a chapter with 3+ of their mistakes waiting (needs an account): quick questions, the ideas they missed, practice, one old mistake again. It uses none of their messages to you. They can stop and carry on later.";
