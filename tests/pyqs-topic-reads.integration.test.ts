/**
 * PYQs tab reads (migrations 0311 + 0312's year range), against the TEST
 * Supabase project.
 *
 *  - get_chapter_topic_page: a chapter's first questions in every topic,
 *    newest paper first, with each topic's size. PUBLIC rows of one kind only.
 *  - get_chapter_topic_more: the next questions of ONE topic ("Show 10 more"),
 *    empty past the end, never an error.
 *  - get_my_chapter_progress: per chapter, how many questions the signed-in
 *    student has answered in practice and how many they got right (their
 *    latest graded answer), from their own rows only.
 *
 * The chapter, its topics and its questions are this run's own, so another
 * session's fixtures on the shared test project cannot move the numbers.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { mustSignIn } from "./helpers/fixture";
import { testRunId } from "./helpers/runId";
import { SEED_CONTENT_HASH_PREFIX } from "./helpers/testdb";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY;

const RUN = testRunId();

type PageRow = {
  subtopic_id: string | null;
  subtopic_name: string | null;
  subtopic_order: number | null;
  topic_count: number;
  question_id: string;
  rn: number;
};
type MoreRow = { question_id: string; rn: number };
type ProgressRow = { chapter_id: string; answered: number; right: number };

describe.skipIf(!HAS_ENV)("PYQs tab reads (0311)", () => {
  let admin: SupabaseClient;
  let anon: SupabaseClient;
  let client: SupabaseClient;
  const users: string[] = [];
  let me = "";
  let other = "";
  let examId = "";
  let chapterId = "";
  const topic: Record<"t1" | "t2" | "t3", string> = { t1: "", t2: "", t3: "" };
  /** Fixture question ids by a readable key. */
  const q: Record<string, string> = {};

  beforeAll(async () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    anon = createClient(url, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });

    const mk = async (tag: string) => {
      const c = await admin.auth.admin.createUser({ email: `pyqstab_${tag}_${RUN}@test.local`, password: `Pw-${RUN}-${tag}`, email_confirm: true });
      if (c.error) throw new Error(c.error.message);
      users.push(c.data.user!.id);
      return c.data.user!.id;
    };
    me = await mk("me");
    other = await mk("other");
    client = createClient(url, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
    await mustSignIn("pyqs-tab student", client, { email: `pyqstab_me_${RUN}@test.local`, password: `Pw-${RUN}-me` });

    // Borrow the org, exam and subject of a seed question; the chapter is ours.
    const { data: seed, error: seedErr } = await admin
      .from("questions")
      .select("org_id, exam_id, subject_id")
      .like("content_hash", `${SEED_CONTENT_HASH_PREFIX}%`)
      .limit(1)
      .single();
    if (seedErr || !seed) throw new Error(`need a seed question: ${seedErr?.message}`);
    examId = seed.exam_id;

    const { data: ch, error: chErr } = await admin
      .from("chapters")
      .insert({ subject_id: seed.subject_id, name: `PYQs tab ${RUN}` })
      .select("id")
      .single();
    if (chErr) throw new Error(chErr.message);
    chapterId = ch.id;

    // T1 taught second, T2 taught first, T3 has no teaching order.
    const { data: subs, error: subErr } = await admin
      .from("subtopics")
      .insert([
        { chapter_id: chapterId, name: `T1 ${RUN}`, order_index: 2 },
        { chapter_id: chapterId, name: `T2 ${RUN}`, order_index: 1 },
        { chapter_id: chapterId, name: `T3 ${RUN}`, order_index: null },
      ])
      .select("id, name");
    if (subErr) throw new Error(subErr.message);
    for (const s of subs!) {
      if (s.name.startsWith("T1")) topic.t1 = s.id;
      if (s.name.startsWith("T2")) topic.t2 = s.id;
      if (s.name.startsWith("T3")) topic.t3 = s.id;
    }

    type Spec = {
      key: string;
      sub: string | null;
      year?: number | null;
      month?: string | null;
      vis?: "PUBLIC" | "PRIVATE";
      kind?: "pyq" | "practice";
    };
    const specs: Spec[] = [
      // T1: four PUBLIC pyqs out of year order, one PRIVATE, one practice.
      { key: "t1y2026", sub: topic.t1, year: 2026 },
      { key: "t1y2024", sub: topic.t1, year: 2024 },
      { key: "t1y2025", sub: topic.t1, year: 2025 },
      { key: "t1y2023", sub: topic.t1, year: 2023 },
      { key: "t1private", sub: topic.t1, year: 2027, vis: "PRIVATE" },
      { key: "t1practice", sub: topic.t1, year: null, kind: "practice" },
      // T2: one year, two months (as printed: short and long): the later month comes first.
      { key: "t2jan", sub: topic.t2, year: 2020, month: "Jan" },
      { key: "t2jun", sub: topic.t2, year: 2020, month: "June" },
      // T3: sixteen, more than the per-topic ceiling of 14.
      ...Array.from({ length: 16 }, (_, i) => ({ key: `t3y${2000 + i}`, sub: topic.t3, year: 2000 + i })),
      // No topic at all.
      { key: "none1", sub: null, year: 2019 },
      { key: "none2", sub: null, year: 2018 },
    ];
    const rows = specs.map((s, i) => ({
      org_id: seed.org_id,
      exam_id: seed.exam_id,
      subject_id: seed.subject_id,
      chapter_id: chapterId,
      subtopic_id: s.sub,
      text: `PYQs tab fixture ${s.key} ${RUN}`,
      difficulty: "EASY",
      content_hash: `pyqstab-${RUN}-${i}`,
      created_by: me,
      visibility: s.vis ?? "PUBLIC",
      question_kind: s.kind ?? "pyq",
      question_format: "subjective",
      pyq_year: s.year ?? null,
      pyq_month: s.month ?? null,
      source_row: i + 1,
    }));
    const { data: ins, error: insErr } = await admin.from("questions").insert(rows).select("id, text");
    if (insErr) throw new Error(insErr.message);
    for (const r of ins!) q[r.text.split(" ")[3]] = r.id;

    // My practice history. Times are explicit so "latest" is unambiguous.
    const at = (m: number) => new Date(Date.UTC(2026, 10, 1, 10, m)).toISOString();
    const practiced = (user: string, id: string, m: number, correct?: boolean) => ({
      user_id: user,
      kind: "question_practiced",
      ref_id: id,
      ref_kind: "question",
      metadata: correct === undefined ? { surface: "bank" } : { surface: "bank", chose: "A", correct },
      created_at: at(m),
    });
    const { error: actErr } = await admin.from("user_activity").insert([
      practiced(me, q.t1y2026, 1, true),
      practiced(me, q.t1y2026, 2, false), // latest is wrong: not right
      practiced(me, q.t1y2025, 3, true), // right
      practiced(me, q.t1y2024, 4), // revealed, never picked: answered, not right
      practiced(me, q.t1y2023, 5, false),
      practiced(me, q.t1y2023, 6, true), // latest is right
      practiced(me, q.t1private, 7, true), // PRIVATE: not counted
      practiced(other, q.t2jan, 8, true), // someone else's
      { user_id: me, kind: "answer_wrong", ref_id: q.t2jun, ref_kind: "question", metadata: { surface: "mock" }, created_at: at(9) },
    ]);
    if (actErr) throw new Error(actErr.message);
  });

  afterAll(async () => {
    if (chapterId) {
      await admin.from("questions").delete().eq("chapter_id", chapterId);
      await admin.from("subtopics").delete().eq("chapter_id", chapterId);
      await admin.from("chapters").delete().eq("id", chapterId);
    }
    for (const id of users) {
      await admin.from("user_activity").delete().eq("user_id", id);
      await admin.auth.admin.deleteUser(id);
    }
  });

  const page = async (db: SupabaseClient, kind: "pyq" | "practice", perTopic: number) => {
    const { data, error } = await db.rpc("get_chapter_topic_page", {
      p_chapter_id: chapterId,
      p_kind: kind,
      p_per_topic: perTopic,
    });
    if (error) throw new Error(error.message);
    return (data ?? []) as PageRow[];
  };
  const inTopic = (rows: PageRow[], sub: string | null) =>
    rows.filter((r) => r.subtopic_id === sub).sort((a, b) => a.rn - b.rn);

  it("gives every topic its first questions, newest paper first, signed out", async () => {
    const rows = await page(anon, "pyq", 2);
    const t1 = inTopic(rows, topic.t1);
    expect(t1.map((r) => r.question_id)).toEqual([q.t1y2026, q.t1y2025]);
    expect(t1.map((r) => r.rn)).toEqual([1, 2]);
    // The topic's size counts its PUBLIC rows of this kind, not just the ones returned.
    expect(Number(t1[0].topic_count)).toBe(4);
    expect(t1[0].subtopic_name).toBe(`T1 ${RUN}`);
    expect(t1[0].subtopic_order).toBe(2);

    const t2 = inTopic(rows, topic.t2);
    expect(t2.map((r) => r.question_id)).toEqual([q.t2jun, q.t2jan]);
    expect(t2[0].subtopic_order).toBe(1);

    const t3 = inTopic(rows, topic.t3);
    expect(t3).toHaveLength(2);
    expect(Number(t3[0].topic_count)).toBe(16);
    expect(t3[0].subtopic_order).toBeNull();

    // Questions with no topic come back as their own group.
    const none = inTopic(rows, null);
    expect(none.map((r) => r.question_id)).toEqual([q.none1, q.none2]);
    expect(Number(none[0].topic_count)).toBe(2);
  });

  it("never returns a PRIVATE row or a row of the other kind", async () => {
    const ids = (await page(client, "pyq", 14)).map((r) => r.question_id);
    expect(ids).not.toContain(q.t1private);
    expect(ids).not.toContain(q.t1practice);
    const practice = await page(anon, "practice", 14);
    expect(practice.map((r) => r.question_id)).toEqual([q.t1practice]);
  });

  it("keeps the per-topic number between 1 and 14", async () => {
    // 14 x the 68 topics of the largest chapter stays under PostgREST's 1,000 rows.
    expect(inTopic(await page(anon, "pyq", 100), topic.t3)).toHaveLength(14);
    expect(inTopic(await page(anon, "pyq", 0), topic.t1)).toHaveLength(1);
  });

  const more = async (sub: string | null, offset: number, limit: number) => {
    const { data, error } = await anon.rpc("get_chapter_topic_more", {
      p_chapter_id: chapterId,
      p_kind: "pyq",
      p_subtopic_id: sub,
      p_offset: offset,
      p_limit: limit,
    });
    if (error) throw new Error(error.message);
    return ((data ?? []) as MoreRow[]).sort((a, b) => a.rn - b.rn);
  };

  it("pages through one topic in the same order", async () => {
    const rows = await more(topic.t1, 1, 2);
    expect(rows.map((r) => r.question_id)).toEqual([q.t1y2025, q.t1y2024]);
    expect(rows.map((r) => r.rn)).toEqual([2, 3]);
  });

  it("answers past the end with nothing, and reads a negative offset as 0", async () => {
    expect(await more(topic.t1, 50, 10)).toEqual([]);
    expect((await more(topic.t1, -5, 1)).map((r) => r.question_id)).toEqual([q.t1y2026]);
  });

  it("pages the questions with no topic when the topic is null", async () => {
    expect((await more(null, 1, 10)).map((r) => r.question_id)).toEqual([q.none2]);
  });

  it("keeps a page of more between 1 and 20", async () => {
    expect(await more(topic.t3, 0, 500)).toHaveLength(16);
    expect(await more(topic.t3, 0, 0)).toHaveLength(1);
  });

  // The chapter page's year choice (0312): All · Last 5 · Last 3 · one year.
  const pageIn = async (from: number | null, to: number | null, kind: "pyq" | "practice" = "pyq") => {
    const { data, error } = await anon.rpc("get_chapter_topic_page", {
      p_chapter_id: chapterId,
      p_kind: kind,
      p_per_topic: 14,
      p_year_from: from,
      p_year_to: to,
    });
    if (error) throw new Error(error.message);
    return (data ?? []) as PageRow[];
  };

  it("narrows every topic, and its size, to a year range", async () => {
    const rows = await pageIn(2024, null);
    const t1 = inTopic(rows, topic.t1);
    expect(t1.map((r) => r.question_id)).toEqual([q.t1y2026, q.t1y2025, q.t1y2024]);
    expect(Number(t1[0].topic_count)).toBe(3);
    // A topic with nothing in the range is not returned at all.
    expect(inTopic(rows, topic.t2)).toEqual([]);
    expect(inTopic(rows, topic.t3)).toEqual([]);
    expect(inTopic(rows, null)).toEqual([]);
  });

  it("reads one year when from and to are the same", async () => {
    const t1 = inTopic(await pageIn(2025, 2025), topic.t1);
    expect(t1.map((r) => r.question_id)).toEqual([q.t1y2025]);
    expect(Number(t1[0].topic_count)).toBe(1);
  });

  it("drops rows with no year once a range is set", async () => {
    expect(await pageIn(2000, null, "practice")).toEqual([]);
    // No range: practice rows (no year) are all there, as before.
    expect((await pageIn(null, null, "practice")).map((r) => r.question_id)).toEqual([q.t1practice]);
  });

  it("pages one topic inside the same year range", async () => {
    const { data, error } = await anon.rpc("get_chapter_topic_more", {
      p_chapter_id: chapterId,
      p_kind: "pyq",
      p_subtopic_id: topic.t1,
      p_offset: 1,
      p_limit: 5,
      p_year_from: 2024,
      p_year_to: null,
    });
    if (error) throw new Error(error.message);
    const rows = ((data ?? []) as MoreRow[]).sort((a, b) => a.rn - b.rn);
    expect(rows.map((r) => r.question_id)).toEqual([q.t1y2025, q.t1y2024]);
  });

  const progress = async (db: SupabaseClient, kind: "pyq" | "practice" = "pyq") => {
    const { data, error } = await db.rpc("get_my_chapter_progress", { p_exam_id: examId, p_kind: kind });
    if (error) throw new Error(error.message);
    return (data ?? []) as ProgressRow[];
  };

  it("counts my answered and right questions per chapter, from my own rows", async () => {
    const mine = (await progress(client)).find((r) => r.chapter_id === chapterId);
    // Answered: 2026, 2025, 2024, 2023. Not the PRIVATE one, not a mock's
    // answer_wrong, not another student's. Right: 2025 and 2023 (latest graded
    // answer right); 2026's latest is wrong, 2024 was only revealed.
    expect(mine).toBeDefined();
    expect(Number(mine!.answered)).toBe(4);
    expect(Number(mine!.right)).toBe(2);
  });

  it("counts only questions of the kind asked for", async () => {
    expect((await progress(client, "practice")).find((r) => r.chapter_id === chapterId)).toBeUndefined();
  });

  it("returns nothing signed out", async () => {
    const { data, error } = await anon.rpc("get_my_chapter_progress", { p_exam_id: examId, p_kind: "pyq" });
    // Not granted to anon: either refused or empty, never someone's numbers.
    if (!error) expect(data ?? []).toEqual([]);
  });
});
