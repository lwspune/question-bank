/**
 * What V is told about a student who has V+ (0406), added to the brief it gets
 * with every message (lib/chat/studentBrief.ts). Written by code from stored
 * answers, in the words the lesson page uses, so V and /plus cannot disagree.
 * A line with nothing in it is left out.
 *
 * Pure. Spec: tests/plus-brief.test.ts.
 */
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
};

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
    "V+. This student has V+, their own tutor, and V+ is you: same chat, and you also lead their lessons. Call yourself V+ if you name yourself.",
    `- Their lessons are at ${PLUS_PATH}, one idea at a time, for ${i.exam}.`,
  ];
  if (i.open) out.push(`- Lesson open now, not finished: ${i.open}`);
  else if (i.today) out.push(`- Today's idea: ${i.today.name} (${i.today.chapter}). ${todayLine(i.today.state, i.today.lastRight)} ${marksLine(i.today.marks)}`);
  if (i.doneThisWeek > 0) out.push(`- Lessons finished this week: ${i.doneThisWeek}${i.days === null ? "" : ` of the ${i.days} they planned`}`);
  if (i.daysLeft !== null) out.push(`- Exam: ${weeksWords(i.daysLeft)}`);
  if (i.taught.length > 0) out.push(`- Taught last: ${i.taught.map((t) => `${t.name} (${lower(dayWords(t.at, i.now))}): ${STANDS[t.state]}`).join("; ")}`);
  if (i.slipped.length > 0) out.push(`- Came back wrong after a lesson: ${i.slipped.join(", ")}`);
  out.push(
    "How to use it: when their question rests on one of these ideas, say so in one short line and build on it. Asked what to study, give today's idea or the open lesson and the link. Say nothing about their plan or progress that is not written here. Never mention lessons or days missed."
  );
  return out.join("\n");
}

const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
