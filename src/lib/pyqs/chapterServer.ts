/**
 * The PYQs chapter page's reads (step 4, owner OK 2026-12-04): the chapter's
 * topics with the questions the page puts in its HTML, and one "Show more"
 * page of a topic for GET /api/questions/topic.
 *
 * Two-phase, like /browse: get_chapter_topic_page / get_chapter_topic_more
 * (migration 0311) return ids in order, then queryQuestionsByIds fetches the
 * wide rows for just those ids. The anon client: PUBLIC questions only, one
 * cached copy for everyone. Server only.
 */
import { createSupabaseAnonClient, createTypedAnonClient } from "@/lib/supabase/server";
import { queryQuestionsByIds, type QuestionRow } from "@/lib/questions/query";
import { buildTopics, renderPlan, TOPIC_MORE_STEP, type Topic } from "@/lib/pyqs/topics";

/** Ids fetched per topic for the page: the most 0311 hands out (68 topics x 14 stays under PostgREST's 1,000 rows). */
const PER_TOPIC = 14;

export type ChapterTopicsData = {
  topics: Topic[];
  /** Per topic, how many of its fetched ids are in the page (renderPlan). */
  plan: number[];
  /** Every question the page carries, by id. */
  rows: Map<string, QuestionRow>;
};

export async function loadChapterTopics(chapterId: string, kind: "pyq" | "practice"): Promise<ChapterTopicsData> {
  const { data, error } = await createTypedAnonClient().rpc("get_chapter_topic_page", {
    p_chapter_id: chapterId,
    p_kind: kind,
    p_per_topic: PER_TOPIC,
  });
  if (error) throw new Error(`chapter topics: ${error.message}`);
  const topics = buildTopics(data ?? []);
  const plan = renderPlan(topics);
  const ids = topics.flatMap((t, i) => t.questionIds.slice(0, plan[i]));
  const fetched = await queryQuestionsByIds(createSupabaseAnonClient(), ids, { withRepeatLines: true });
  return { topics, plan, rows: new Map(fetched.map((q) => [q.id, q])) };
}

/** The next questions of one topic, in the page's order. A page past the end is empty. */
export async function loadTopicMore(input: {
  chapterId: string;
  kind: "pyq" | "practice";
  subtopicId: string | null;
  offset: number;
}): Promise<QuestionRow[]> {
  const { data, error } = await createTypedAnonClient().rpc("get_chapter_topic_more", {
    p_chapter_id: input.chapterId,
    p_kind: input.kind,
    // The generated type says string; null asks for the questions with no topic (0311: IS NOT DISTINCT FROM).
    p_subtopic_id: input.subtopicId as string,
    p_offset: input.offset,
    p_limit: TOPIC_MORE_STEP,
  });
  if (error) throw new Error(`topic more: ${error.message}`);
  const ids = [...(data ?? [])].sort((a, b) => Number(a.rn) - Number(b.rn)).map((r) => r.question_id);
  const rows = await queryQuestionsByIds(createSupabaseAnonClient(), ids, { withRepeatLines: true });
  const byId = new Map(rows.map((q) => [q.id, q]));
  return ids.flatMap((id) => byId.get(id) ?? []);
}
