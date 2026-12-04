/**
 * A PYQs chapter page's own answers (2026-12-04): the mark on each card, each
 * topic's done count, the topic to open first, and "Show more" skipping what
 * the student has done. From get_my_chapter_answers (migration 0312), read
 * after the page loads, so the cached page stays the same for everyone.
 *
 * Pure. Spec: tests/pyqs-personal.test.ts.
 */

/** One row of get_my_chapter_answers. */
export type MyAnswer = {
  questionId: string;
  subtopicId: string | null;
  /** The latest answer with a pick: right or wrong. null = only ever revealed. */
  isRight: boolean | null;
  /** The option picked in that answer. */
  chose: string | null;
};

export type CardMark = { kind: "right" | "wrong" | "seen"; chose: string | null };

export function cardMark(a: MyAnswer | undefined): CardMark | null {
  if (!a) return null;
  if (a.isRight === null) return { kind: "seen", chose: null };
  return { kind: a.isRight ? "right" : "wrong", chose: a.chose };
}

/** Done questions per topic (null = the questions with no topic). */
export function topicDone(answers: readonly MyAnswer[]): Map<string | null, number> {
  const done = new Map<string | null, number>();
  for (const a of answers) done.set(a.subtopicId, (done.get(a.subtopicId) ?? 0) + 1);
  return done;
}

/** The first topic, in page order, with questions left; null when every one is done. */
export function firstUnfinished(
  topics: readonly { subtopicId: string | null; count: number }[],
  done: ReadonlyMap<string | null, number>
): number | null {
  const i = topics.findIndex((t) => (done.get(t.subtopicId) ?? 0) < t.count);
  return i < 0 ? null : i;
}

/** "Show more" with "Hide questions I've done" on: the ids not yet done, in order. */
export function skipDone(ids: readonly string[], done: ReadonlySet<string>): string[] {
  return ids.filter((id) => !done.has(id));
}
