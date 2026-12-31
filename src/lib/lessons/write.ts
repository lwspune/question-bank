/**
 * The short form the session files are written in, one file per chapter.
 * Maths goes between dollars (rupees are written ₹), and every session gets
 * the same hour: recall 5, basic 15, build 15, exam level 20, close 5.
 */
import type { LessonPicture, LessonSession, QuestionNotes, Slide, StageId } from "./types";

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

const MINUTES: [StageId, number][] = [
  ["recall", 5],
  ["basic", 15],
  ["build", 15],
  ["exam", 20],
  ["close", 5],
];
type Hour = { title: string; goal: string } & Record<StageId, Slide[]>;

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
