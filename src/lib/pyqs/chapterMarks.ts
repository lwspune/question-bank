/**
 * A PYQs chapter page's own answers (2026-12-04): the mark on each card, each
 * topic's done count, the topic to pick up again, and "Show more" skipping what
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
  /** When it was last answered; Continue finds the last topic from it. */
  lastAt?: string;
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

/**
 * Where a student picks the chapter up again (2026-12-30): the topic they last
 * answered in, or, when that one is done, the next topic with questions left
 * (then an earlier one). Before this the page opened the first topic with
 * questions left, a different topic in about 6 of 10 chapters. null with no
 * answers in these topics, or with every question done.
 */
export function resumeTopic(
  topics: readonly { subtopicId: string | null; count: number }[],
  answers: readonly MyAnswer[]
): { index: number; left: number } | null {
  let last = -1;
  let lastTime = -Infinity;
  for (const a of answers) {
    const i = topics.findIndex((t) => t.subtopicId === a.subtopicId);
    const time = a.lastAt ? Date.parse(a.lastAt) : 0;
    if (i >= 0 && time > lastTime) {
      last = i;
      lastTime = time;
    }
  }
  if (last < 0) return null;
  const done = topicDone(answers);
  for (let step = 0; step < topics.length; step++) {
    const index = (last + step) % topics.length;
    const left = topics[index].count - (done.get(topics[index].subtopicId) ?? 0);
    if (left > 0) return { index, left };
  }
  return null;
}

/** The first question not done, as an index; -1 when all of these are. */
export function firstUndone(rows: readonly { id: string }[], done: ReadonlySet<string>): number {
  return rows.findIndex((q) => !done.has(q.id));
}

/** "Show more" with "Hide questions I've done" on: the ids not yet done, in order. */
export function skipDone(ids: readonly string[], done: ReadonlySet<string>): string[] {
  return ids.filter((id) => !done.has(id));
}
