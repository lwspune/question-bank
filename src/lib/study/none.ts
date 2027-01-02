/**
 * What /study says when it has no lesson for a student (2027-01-02). V's
 * button to it is there for everyone, and it used to send them all to their
 * mistakes, which a new student does not have. Each gets a next step that
 * works. Pure. Spec: tests/study-none.test.ts.
 */
import type { DueQuestion } from "@/lib/drill/select";
import type { ExamEntry } from "@/lib/exam/examContext";
import { STEP_BY_STEP_SUBJECTS } from "@/lib/steps/core";
import { MIN_WAITING } from "./core";

/** exam: no lessons for it · no_checks: mistakes, but no quick check behind them. */
export type NoLessonWhy = "exam" | "no_mistakes" | "too_few" | "no_checks";
export type NoLesson = {
  why: NoLessonWhy;
  line: string;
  /** The first is the button to press. */
  links: { label: string; href: string }[];
};

const orList = (xs: readonly string[]) => (xs.length < 2 ? (xs[0] ?? "") : `${xs.slice(0, -1).join(", ")} or ${xs[xs.length - 1]}`);

export function noLesson(i: {
  /** Their waiting mistakes, as Fix your mistakes counts them. */
  due: readonly DueQuestion[];
  /** The exam they are on; null when it is not known. */
  exam: ExamEntry | null;
  /** That exam's notes, when it has any. */
  notesHref: string | null;
}): NoLesson {
  const mistakes = { label: "Go to your mistakes", href: "/review" };
  const practise = { label: "Practise a chapter", href: i.exam ? `/questions/${i.exam.slug}` : "/questions" };
  const waiting = i.due.length;
  const subjects = i.exam ? STEP_BY_STEP_SUBJECTS[i.exam.examName] : undefined;

  if (i.exam && !subjects) {
    const none = `I do not have lessons for ${i.exam.displayName} yet.`;
    if (waiting > 0) return { why: "exam", line: `${none} You can still fix the questions you got wrong, or practise a chapter.`, links: [mistakes, practise] };
    return i.notesHref
      ? { why: "exam", line: `${none} You can practise its questions or read its notes.`, links: [practise, { label: "Read the notes", href: i.notesHref }] }
      : { why: "exam", line: `${none} You can practise its questions.`, links: [practise] };
  }

  if (waiting === 0) {
    const where = subjects ? `a chapter of ${orList(subjects)}` : "a chapter of JEE Main, NDA, MHT-CET, CBSE Class 12 or Maharashtra HSC";
    return {
      why: "no_mistakes",
      line: `I make a lesson from your mistakes, and you have none waiting. Practise ${where}. Once you have ${MIN_WAITING} questions wrong in one chapter, come back and I can teach you from them.`,
      links: [practise],
    };
  }

  const inChapter = new Map<string, number>();
  for (const q of i.due) if (q.chapterId) inChapter.set(q.chapterId, (inChapter.get(q.chapterId) ?? 0) + 1);
  if (Math.max(0, ...inChapter.values()) < MIN_WAITING) {
    const have = waiting < MIN_WAITING ? `You have ${waiting} so far.` : `You have ${waiting} waiting, but not ${MIN_WAITING} in the same chapter.`;
    return { why: "too_few", line: `A lesson needs ${MIN_WAITING} mistakes waiting in one chapter. ${have}`, links: [mistakes, practise] };
  }
  return { why: "no_checks", line: "I cannot make a lesson from the mistakes you have waiting right now. You can still fix them one by one.", links: [mistakes, practise] };
}
