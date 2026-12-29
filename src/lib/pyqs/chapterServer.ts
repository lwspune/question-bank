/**
 * The PYQs chapter page's reads (step 4, owner OK 2026-12-04): the chapter's
 * topics with the questions the page puts in its HTML, and one "Show more"
 * page of a topic for GET /api/questions/topic.
 *
 * Two-phase, like /browse: get_chapter_topic_page / get_chapter_topic_more
 * (migrations 0311, 0312 with a year range) return ids in order, then queryQuestionsByIds fetches the
 * wide rows for just those ids. The anon client: PUBLIC questions only, one
 * cached copy for everyone. Server only.
 */
import { createSupabaseAnonClient, createTypedAnonClient } from "@/lib/supabase/server";
import { queryQuestionsByIds, type QuestionRow } from "@/lib/questions/query";
import { buildTopics, renderPlan, TOPIC_MORE_STEP, topUpRequests, type Topic } from "@/lib/pyqs/topics";

/** Ids fetched per topic for the page: the most 0311 hands out (68 topics x 14 stays under PostgREST's 1,000 rows). */
const PER_TOPIC = 14;

export type ChapterTopicsData = {
  topics: Topic[];
  /** Per topic, how many of its fetched ids are in the page (renderPlan). */
  plan: number[];
  /** Every question the page carries, by id. */
  rows: Map<string, QuestionRow>;
};

/** A year range (the chapter page's year buttons, migration 0312); null = no bound. */
export type YearRange = { yearFrom: number | null; yearTo: number | null };
const ALL_YEARS: YearRange = { yearFrom: null, yearTo: null };

export async function loadChapterTopics(
  chapterId: string,
  kind: "pyq" | "practice",
  years: YearRange = ALL_YEARS
): Promise<ChapterTopicsData> {
  const { data, error } = await createTypedAnonClient().rpc("get_chapter_topic_page", {
    p_chapter_id: chapterId,
    p_kind: kind,
    p_per_topic: PER_TOPIC,
    ...yearArgs(years),
  });
  if (error) throw new Error(`chapter topics: ${error.message}`);
  const topics = buildTopics(data ?? []);
  // A chapter with few topics: more of each, so the page still holds 50.
  const extra = topUpRequests(topics);
  if (extra.length > 0) {
    const pages = await Promise.all(
      extra.map((r) =>
        readTopicIds({ chapterId, kind, subtopicId: topics[r.index].subtopicId, offset: r.offset, limit: r.limit, ...years })
      )
    );
    extra.forEach((r, k) => topics[r.index].questionIds.push(...pages[k]));
  }
  const plan = renderPlan(topics);
  const ids = topics.flatMap((t, i) => t.questionIds.slice(0, plan[i]));
  const fetched = await queryQuestionsByIds(createSupabaseAnonClient(), ids, { withRepeatLines: true, withPassages: true });
  return { topics, plan, rows: new Map(fetched.map((q) => [q.id, q])) };
}

/** The next questions of one topic, in the page's order. A page past the end is empty. */
export async function loadTopicMore(input: {
  chapterId: string;
  kind: "pyq" | "practice";
  subtopicId: string | null;
  offset: number;
} & Partial<YearRange>): Promise<QuestionRow[]> {
  const ids = await readTopicIds({ yearFrom: null, yearTo: null, ...input, limit: TOPIC_MORE_STEP });
  const rows = await queryQuestionsByIds(createSupabaseAnonClient(), ids, { withRepeatLines: true, withPassages: true });
  const byId = new Map(rows.map((q) => [q.id, q]));
  return ids.flatMap((id) => byId.get(id) ?? []);
}

/** The RPCs' year arguments: left out when unbounded, so an all-years read is the call it always was. */
function yearArgs(y: YearRange): { p_year_from?: number; p_year_to?: number } {
  return {
    ...(y.yearFrom !== null ? { p_year_from: y.yearFrom } : {}),
    ...(y.yearTo !== null ? { p_year_to: y.yearTo } : {}),
  };
}

/** One topic's ids from `offset`, in the page's order (at most 20: migration 0311). */
async function readTopicIds(input: {
  chapterId: string;
  kind: "pyq" | "practice";
  subtopicId: string | null;
  offset: number;
  limit: number;
} & YearRange): Promise<string[]> {
  const { data, error } = await createTypedAnonClient().rpc("get_chapter_topic_more", {
    p_chapter_id: input.chapterId,
    p_kind: input.kind,
    // The generated type says string; null asks for the questions with no topic (0311: IS NOT DISTINCT FROM).
    p_subtopic_id: input.subtopicId as string,
    p_offset: input.offset,
    p_limit: input.limit,
    ...yearArgs(input),
  });
  if (error) throw new Error(`topic ids: ${error.message}`);
  return [...(data ?? [])].sort((a, b) => Number(a.rn) - Number(b.rn)).map((r) => r.question_id);
}
