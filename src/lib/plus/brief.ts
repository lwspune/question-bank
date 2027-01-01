/**
 * What V is told about a student who has V+ (0406), added to the brief it gets
 * with every message (lib/chat/studentBrief.ts). Written by code from stored
 * answers, in the words the lesson page uses, so V and /plus cannot disagree.
 * A line with nothing in it is left out.
 *
 * Pure. Spec: tests/plus-brief.test.ts.
 */
import { MESSAGES_A_DAY } from "./tutor";
import type { IdeaState } from "./ideas";
import { dayWords } from "./memory";
import { weeksWords } from "./plan";
import { PLUS_PATH, marksLine, todayLine } from "./words";

export type PlusBriefInput = {
  now: Date;
  exam: string;
  daysLeft: number | null;
  /** Days a week they said they can study. */
  days: number | null;
  doneThisWeek: number;
  today: { name: string; chapter: string; state: IdeaState; lastRight: boolean; marks: number } | null;
  /** The idea of a lesson left open. */
  open: string | null;
  /** Newest first. */
  taught: readonly { name: string; at: string; state: IdeaState }[];
  slipped: readonly string[];
  /** Put in the plan by them (0408), the first to come first. */
  wanted: readonly string[];
};

const PLAN_PATH = `${PLUS_PATH}/plan`;
const OPENING = "V+.";

const STANDS: Record<IdeaState, string> = {
  knows: "they know it",
  fading: "known, but a while ago",
  shaky: "not sure yet",
  guessed: "last one right only after a wrong try",
  missing: "still missing",
  unseen: "not tried since",
};

export function plusBrief(i: PlusBriefInput): string {
  const out = [
    `${OPENING} This student has V+, their own tutor, and V+ is you: same chat, and you also lead their lessons. Call yourself V+ if you name yourself.`,
    `- Their lessons are at ${PLUS_PATH}, one idea at a time, for ${i.exam}. Their plan up to the exam is at ${PLAN_PATH}.`,
  ];
  if (i.open) out.push(`- Lesson open now, not finished: ${i.open}`);
  else if (i.today) out.push(`- Today's idea: ${i.today.name} (${i.today.chapter}). ${todayLine(i.today.state, i.today.lastRight)} ${marksLine(i.today.marks)}`);
  if (i.doneThisWeek > 0) out.push(`- Lessons finished this week: ${i.doneThisWeek}${i.days === null ? "" : ` of the ${i.days} they planned`}`);
  if (i.daysLeft !== null) out.push(`- Exam: ${weeksWords(i.daysLeft)}`);
  if (i.taught.length > 0) out.push(`- Taught last: ${i.taught.map((t) => `${t.name} (${lower(dayWords(t.at, i.now))}): ${STANDS[t.state]}`).join("; ")}`);
  if (i.slipped.length > 0) out.push(`- Came back wrong after a lesson: ${i.slipped.join(", ")}`);
  if (i.wanted.length > 0) out.push(`- They put in their plan themselves, next to come: ${i.wanted.join(", ")}`);
  out.push(`- Their limit: ${MESSAGES_A_DAY} messages a day to you, in lessons and in this chat counted together. The hourly limits above are not theirs.`);
  out.push(
    `How to use it: when their question rests on one of these ideas, say so in one short line and build on it. Asked what to study, give today's idea or the open lesson and the link. "My plan" means this plan: answer from these lines with ${PLAN_PATH}, and never call my_plan or plan_week or offer another plan unless they ask for a timetable of days. V+ is already theirs; you have no price for it, so if they ask, say so and give /contact. When they say they are stuck, a card under your reply asks whether to put the idea in their plan: you cannot change the plan, so never offer to or say you did. They take ideas out, or put them back, at ${PLAN_PATH}. Say nothing about their plan or progress that is not written here. Never mention lessons or days missed.`
  );
  return out.join("\n");
}

/** The pages V may link to because of this brief. Read from the brief's own opening, never from words the student typed. */
export const plusLinks = (brief: string | null | undefined): string[] => (brief?.includes(`${OPENING} This student has V+`) ? [PLUS_PATH, PLAN_PATH] : []);

const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
