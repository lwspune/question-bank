/**
 * What teaches an idea on Back to basics (owner, 2027-01-02): its lesson's video,
 * else the Learn lesson, else the short note. The quick questions stay under it.
 *
 * ideaLessons.json says which lesson: idea -> "<course>:<lesson chapter>/<lesson>",
 * matched by hand (scripts/basics/README.md), or null = read, and no lesson covers
 * it. A topic match is not enough: most topics have several lessons. An idea not in
 * the file is not matched yet, and keeps its note.
 *
 * A video needs nothing here: it sits on its lesson (learn_videos, 0409), so it
 * shows once uploaded.
 *
 * Pure, and server-side only for its size (the file grows to every idea).
 * Spec: tests/basics-teach.test.ts; live: tests/basics-lessons-live.test.ts.
 */
import type { LessonTarget } from "@/lib/learn/links";
import type { TeachKind } from "./back";
import ideaLessons from "./ideaLessons.json";

/** A live Learn lesson; `seconds` is its video's length, null without one. */
export type LiveLesson = { title: string; seconds: number | null };

export type Teach = { kind: "watch"; target: LessonTarget; title: string; minutes: number } | { kind: "learn"; target: LessonTarget; title: string } | { kind: "read" };

export const TEACH_LABEL: Record<TeachKind, string> = { watch: "Watch", learn: "Learn", read: "Read" };

const LESSONS = new Map(Object.entries(ideaLessons as Record<string, string | null>));

/** The lesson that teaches an idea; null = none covers it; undefined = not matched yet. */
export function ideaLesson(concept: string): LessonTarget | null | undefined {
  const at = LESSONS.get(concept);
  if (!at) return at === null ? null : undefined;
  const [course, lesson] = at.split(":");
  const [chapter, slug] = lesson.split("/");
  return { course, chapter, concept: slug };
}

export const lessonKey = (l: Pick<LessonTarget, "chapter" | "concept">): string => `${l.chapter}/${l.concept}`;

export function teachFor(concept: string, live: ReadonlyMap<string, LiveLesson>): Teach {
  const target = ideaLesson(concept);
  const lesson = target && live.get(lessonKey(target));
  if (!target || !lesson) return { kind: "read" };
  if (lesson.seconds === null) return { kind: "learn", target, title: lesson.title };
  return { kind: "watch", target, title: lesson.title, minutes: Math.max(1, Math.round(lesson.seconds / 60)) };
}
