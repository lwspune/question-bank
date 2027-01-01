/**
 * Where the student is in a Study with V lesson, told by the lesson to V's
 * window over it (2027-01-01): the way back it offers, and what V is told a
 * message is about. Module state: one lesson, one window, one tab.
 */
import type { LessonRef } from "./forV";

export type LessonPlace = {
  /** The question or idea on screen; a new one ends the chat's talk about the last. */
  key: string;
  chapter: string;
  /** "Question 2 of 5"; null on a part with no question. */
  line: string | null;
  lesson: LessonRef;
};

let place: LessonPlace | null = null;
const listeners = new Set<() => void>();
const tell = () => listeners.forEach((fn) => fn());

/** The returned clean-up never clears a place set after it. */
export function setLessonPlace(p: LessonPlace): () => void {
  place = p;
  tell();
  return () => {
    if (place !== p) return;
    place = null;
    tell();
  };
}

export const lessonPlace = (): LessonPlace | null => place;

export function watchLessonPlace(fn: () => void): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}
