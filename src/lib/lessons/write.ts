/**
 * The short form the session files are written in, one file per chapter.
 * Maths goes between dollars (rupees are written ₹), and every session gets
 * the same hour: recall 5, basic 15, build 15, exam level 20, close 5.
 */
import type { LessonPicture, LessonSession, QuestionNotes, STAGE_ORDER, Slide } from "./types";

export function maths(text: string): string {
  const parts = text.split("$");
  if (parts.length % 2 === 0) throw new Error(`A lone $ in a class slide: ${text}`);
  return parts.map((p, i) => (i % 2 ? `\\(${p}\\)` : p)).join("");
}

/** A question of our own for the class. */
export const ask = (title: string, prompt: string, answer: string, working?: string, picture?: LessonPicture): Slide => ({
  kind: "try",
  title,
  prompt: maths(prompt),
  answer: maths(answer),
  working: working && maths(working),
  picture,
});
/** `formula` is display maths already, so it takes no dollars. */
export const idea = (title: string, formula: string | undefined, points: string[], picture?: LessonPicture): Slide => ({
  kind: "idea",
  title,
  formula,
  points: points.map(maths),
  picture,
});
export const worked = (title: string, prompt: string, steps: string[], answer: string, picture?: LessonPicture): Slide => ({
  kind: "worked",
  title,
  prompt: maths(prompt),
  steps: steps.map(maths),
  answer: maths(answer),
  picture,
});
export const wrong = (title: string, wrongWay: string, right: string, picture?: LessonPicture): Slide => ({
  kind: "mistake",
  title,
  wrong: maths(wrongWay),
  right: maths(right),
  picture,
});
/** `back` is the session that teaches the skill; none when no session does, and the reminder has to be enough. */
export const check = (skill: string, prompt: string, answer: string, reminder: string, back?: LessonSession, picture?: LessonPicture): CheckSlide => ({
  kind: "check",
  skill,
  prompt: maths(prompt),
  answer: maths(answer),
  reminder: maths(reminder),
  more: back && `${back.exam} ${back.chapter}, session ${back.number}: ${back.title}`,
  picture,
});
type Beside = LessonPicture | QuestionNotes | undefined;
const beside = (extras: Beside[]) => {
  const picture = extras.find((x): x is LessonPicture => !!x && "kind" in x);
  const { trap, faster } = extras.find((x): x is QuestionNotes => !!x && !("kind" in x)) ?? {};
  return { picture, ...(trap && { trap: maths(trap) }), ...(faster && { faster: maths(faster) }) };
};
/** A bank question, by id, with its picture and its trap or faster way, in any order. */
export const q = (questionId: string, ...extras: Beside[]): Slide => ({ kind: "question", questionId, ...beside(extras) });
export const challenge = (questionId: string, ...extras: Beside[]): Slide => ({ kind: "question", questionId, challenge: true, ...beside(extras) });
export const recap = (...points: string[]): Slide => ({ kind: "recap", points: points.map(maths) });
/** Three to a slide. */
export const homework = (...ids: string[]): Slide[] =>
  Array.from({ length: Math.ceil(ids.length / 3) }, (_, i) => ({ kind: "homework", questionIds: ids.slice(i * 3, i * 3 + 3) }));

type CheckSlide = Extract<Slide, { kind: "check" }>;
/** A type of question the papers repeat, and the session that teaches it. `label` is its name in the homework plan. */
export type Asked = { says: string; papers: number; session: number; label: string };

/** Ten minutes before session 1: why the chapter matters, then what the class needs for it. */
export function opener([first]: LessonSession[], why: Slide[], checks: CheckSlide[]): LessonSession {
  return {
    slug: first.slug.replace(/-1$/, "-opener"),
    exam: first.exam,
    subject: first.subject,
    chapter: first.chapter,
    number: 0,
    title: "Before you start",
    goal: "See how much the paper asks from this chapter, and check what the class needs for it.",
    stages: [
      { id: "why", minutes: 2, slides: why },
      { id: "ready", minutes: 8, slides: [idea("What you need first", undefined, checks.map((c) => c.skill)), ...checks] },
    ],
  };
}

type HourStage = (typeof STAGE_ORDER)[number];
const MINUTES: [HourStage, number][] = [
  ["recall", 5],
  ["basic", 15],
  ["build", 15],
  ["exam", 20],
  ["close", 5],
];
type Hour = { title: string; goal: string } & Record<HourStage, Slide[]>;

export function chapter(
  of: { exam: string; subject: string; chapter: string; slug: string },
  hours: Hour[],
  firstNumber = 1
): LessonSession[] {
  return hours.map((h, i) => ({
    slug: `${of.slug}-${firstNumber + i}`,
    exam: of.exam,
    subject: of.subject,
    chapter: of.chapter,
    number: firstNumber + i,
    title: h.title,
    goal: h.goal,
    stages: MINUTES.map(([id, minutes]) => ({ id, minutes, slides: h[id] })),
  }));
}
