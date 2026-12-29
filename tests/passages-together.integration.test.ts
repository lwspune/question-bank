/**
 * A passage's questions stay together when a chapter is picked (migration
 * 0392), even though they belong to different topics and came in on different
 * days. Shared directions (a short context) still follow the topic order.
 */
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { queryQuestions } from "@/lib/questions/query";
import { EMPTY_FILTERS } from "@/lib/questions/filters";
import { contentHash } from "@/lib/upload/hash";
import { testRunId } from "./helpers/runId";

const HAS_ENV = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
const RUN_ID = testRunId();
const LONG = "A passage long enough to be read before its questions. ".repeat(8);
const SHORT = "Directions: choose the right word.";

type TopicName = "first" | "second";
// Never older than the seed: other tests borrow "the oldest PUBLIC question" because the seed is never deleted.
const ROWS: { name: string; topic: TopicName; row: number; set?: string; context?: string; minutesOld: number }[] = [
  { name: "plain-first", topic: "first", row: 1, minutesOld: 0 },
  { name: "p1", topic: "second", row: 2, set: "P", context: LONG, minutesOld: 0 },
  { name: "p2", topic: "first", row: 3, set: "P", context: LONG, minutesOld: 0 },
  { name: "p3", topic: "second", row: 4, set: "P", context: LONG, minutesOld: 1 },
  { name: "p4", topic: "first", row: 5, set: "P", context: LONG, minutesOld: 0 },
  { name: "d1", topic: "second", row: 6, set: "D", context: SHORT, minutesOld: 0 },
  { name: "d2", topic: "first", row: 7, set: "D", context: SHORT, minutesOld: 0 },
  { name: "plain-second", topic: "second", row: 8, minutesOld: 0 },
];

function must<R extends { data: unknown; error: { message: string } | null }>(r: R): NonNullable<R["data"]> {
  if (r.error || !r.data) throw new Error(r.error?.message ?? "no row");
  return r.data as NonNullable<R["data"]>;
}

describe.skipIf(!HAS_ENV)("queryQuestions: passages stay together", () => {
  let admin: SupabaseClient;
  let orgId: string;
  let examId: string;
  let subjectId: string;
  let chapterId: string;
  let userId: string;
  const topic = {} as Record<TopicName, string>;
  const idOf = new Map<string, string>();
  const nameOf = (id: string | null) => [...idOf].find(([, v]) => v === id)?.[0] ?? null;
  const list = (page = 1, size = 25, extra: Partial<typeof EMPTY_FILTERS> = {}) =>
    queryQuestions(admin, orgId, { ...EMPTY_FILTERS, examId, subjectId, chapterIds: [chapterId], page, ...extra }, size, { withPassages: true });

  beforeAll(async () => {
    admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    const { data: u } = await admin.auth.admin.createUser({ email: `passages-${RUN_ID}@test.local`, password: "ps-pw-1234", email_confirm: true });
    userId = u.user!.id;
    orgId = must(await admin.from("organizations").insert({ name: `PassageOrg_${RUN_ID}` }).select("id").single()).id;
    examId = must(await admin.from("exams").select("id").eq("name", "MHT-CET").single()).id;
    subjectId = must(await admin.from("subjects").insert({ exam_id: examId, name: `PassageSubj_${RUN_ID}` }).select("id").single()).id;
    chapterId = must(await admin.from("chapters").insert({ subject_id: subjectId, name: `PassageCh_${RUN_ID}`, order_index: 0 }).select("id").single()).id;
    const topics = must(
      await admin
        .from("subtopics")
        .insert([
          { chapter_id: chapterId, name: "first", order_index: 1 },
          { chapter_id: chapterId, name: "second", order_index: 2 },
        ])
        .select("id, name")
    );
    for (const t of topics) topic[t.name as TopicName] = t.id;
    const now = Date.now();
    const rows = must(
      await admin
        .from("questions")
        .insert(
          ROWS.map((r) => ({
            org_id: orgId,
            created_by: userId,
            exam_id: examId,
            subject_id: subjectId,
            chapter_id: chapterId,
            subtopic_id: topic[r.topic],
            text: `${r.name}_${RUN_ID}`,
            difficulty: "EASY" as const,
            content_hash: contentHash(`${r.name}_${RUN_ID}`, ["a", "b", "c", "d"], "A"),
            source_row: r.row,
            source_file: `passage-${RUN_ID}`,
            created_at: new Date(now - r.minutesOld * 60_000).toISOString(),
            set_id: r.set ? `${RUN_ID}:${r.set}` : null,
            context: r.context ?? null,
          }))
        )
        .select("id, text")
    );
    for (const r of rows) idOf.set(r.text.replace(`_${RUN_ID}`, ""), r.id);
  });

  afterAll(async () => {
    if (orgId) await admin.from("organizations").delete().eq("id", orgId);
    if (subjectId) await admin.from("subjects").delete().eq("id", subjectId);
    if (userId) await admin.auth.admin.deleteUser(userId);
  });

  it("lists the passage whole, in its own order, where its first question was", async () => {
    const { rows } = await list();
    expect(rows.map((r) => nameOf(r.id))).toEqual(["plain-first", "p1", "p2", "p3", "p4", "d2", "d1", "plain-second"]);
    expect(rows.map((r) => r.passage ?? null).slice(0, 6)).toEqual([
      null,
      { pos: 1, total: 4 },
      { pos: 2, total: 4 },
      { pos: 3, total: 4 },
      { pos: 4, total: 4 },
      null,
    ]);
  });

  it("says when a page cuts a passage, and repeats or drops no question", async () => {
    const one = await list(1, 3);
    const two = await list(2, 3);
    expect([...one.rows, ...two.rows].map((r) => nameOf(r.id))).toEqual(["plain-first", "p1", "p2", "p3", "p4", "d2"]);
    expect(one.cut).toEqual({ previousPage: false, nextPage: true });
    expect(two.cut).toEqual({ previousPage: true, nextPage: false });
    expect(one.totalCount).toBe(8);
  });

  it("knows the passage's full size when a topic filter hides some of it", async () => {
    const { rows } = await list(1, 25, { subtopicIds: [topic.second] });
    expect(rows.map((r) => nameOf(r.id))).toEqual(["p1", "p3", "d1", "plain-second"]);
    expect(rows.slice(0, 2).map((r) => r.passage)).toEqual([{ pos: 1, total: 4 }, { pos: 3, total: 4 }]);
  });

  it("keeps the anchor right when a member hides, leaves or is deleted", async () => {
    const anchorOf = async (...names: string[]) => {
      const rows = must(await admin.from("questions").select("id, list_anchor_id").eq("chapter_id", chapterId));
      return names.map((n) => nameOf(rows.find((r) => r.id === idOf.get(n))?.list_anchor_id ?? null));
    };
    expect(await anchorOf("p1", "p3", "d1")).toEqual(["p2", "p2", null]);

    must(await admin.from("questions").update({ visibility: "PRIVATE" }).eq("id", idOf.get("p2")!).select("id"));
    expect(await anchorOf("p1", "p2", "p3")).toEqual(["p4", null, "p4"]);

    must(await admin.from("questions").update({ set_id: null }).eq("id", idOf.get("p4")!).select("id"));
    expect(await anchorOf("p1", "p3", "p4")).toEqual(["p1", "p1", null]);

    must(await admin.from("questions").delete().eq("id", idOf.get("p1")!).select("id"));
    expect(await anchorOf("p3")).toEqual([null]);
  });
});
