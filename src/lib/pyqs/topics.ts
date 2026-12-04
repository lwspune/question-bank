/**
 * A chapter page's topics (subtopics), folded like the /board reader's
 * sections, from get_chapter_topic_page (migration 0311).
 *
 * Order (owner, 2026-12-04): the teaching order where the chapter has one
 * (subtopics.order_index, written from the /notes chapters), then any topic
 * without one, biggest first. 842 of 1,439 chapter pages have at least one
 * topic without a teaching order, so "biggest first" is the common case.
 * Questions with no topic come last, as one "Other questions" group.
 *
 * Pure. Spec: tests/pyqs-core.test.ts.
 */

/** One row of get_chapter_topic_page. */
export type TopicPageRow = {
  subtopic_id: string | null;
  subtopic_name: string | null;
  subtopic_order: number | null;
  topic_count: number;
  question_id: string;
  rn: number;
};

export type Topic = {
  /** null = the chapter's questions with no topic. */
  subtopicId: string | null;
  name: string;
  /** PUBLIC questions of this kind in the topic, all of them, not just the ones fetched. */
  count: number;
  /** The ids fetched for the page, newest paper first. */
  questionIds: string[];
};

export const OTHER_QUESTIONS_LABEL = "Other questions";

/** The first topic opens with 10 questions; the others hold 5 until opened ("Show 10 more" fetches the rest). */
export const TOPIC_FIRST_SHOWN = 10;
export const TOPIC_OTHERS_SHOWN = 5;
/** How many a "Show more" tap adds. */
export const TOPIC_MORE_STEP = 10;

export function buildTopics(rows: readonly TopicPageRow[]): Topic[] {
  const byId = new Map<string, { topic: Topic; order: number | null; ranked: { id: string; rn: number }[] }>();
  for (const r of rows) {
    const key = r.subtopic_id ?? "";
    let entry = byId.get(key);
    if (!entry) {
      entry = {
        topic: {
          subtopicId: r.subtopic_id,
          name: r.subtopic_id === null ? OTHER_QUESTIONS_LABEL : r.subtopic_name ?? OTHER_QUESTIONS_LABEL,
          count: Number(r.topic_count),
          questionIds: [],
        },
        order: r.subtopic_id === null ? null : r.subtopic_order,
        ranked: [],
      };
      byId.set(key, entry);
    }
    entry.ranked.push({ id: r.question_id, rn: Number(r.rn) });
  }

  const entries = [...byId.values()];
  for (const e of entries) e.topic.questionIds = e.ranked.sort((a, b) => a.rn - b.rn).map((x) => x.id);

  const group = (e: (typeof entries)[number]) => (e.topic.subtopicId === null ? 2 : e.order === null ? 1 : 0);
  entries.sort((a, b) => {
    const g = group(a) - group(b);
    if (g) return g;
    if (group(a) === 0) return (a.order as number) - (b.order as number) || a.topic.name.localeCompare(b.topic.name);
    return b.topic.count - a.topic.count || a.topic.name.localeCompare(b.topic.name);
  });
  return entries.map((e) => e.topic);
}

/** The ids a topic shows before "Show more": 10 in the first topic, 5 in each other. */
export function shownInTopic(topic: Topic, index: number): string[] {
  return topic.questionIds.slice(0, index === 0 ? TOPIC_FIRST_SHOWN : TOPIC_OTHERS_SHOWN);
}
