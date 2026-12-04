/**
 * Personal PYQs reads (migration 0312), against the TEST Supabase project.
 *
 *  - get_my_pyq_progress: per chapter, how many questions the signed-in
 *    student has answered, how many of those they answered by PICKING an
 *    option (graded: a written answer or a bare reveal has no right or wrong,
 *    so "% right" is right / graded), how many they got right, WHEN they last
 *    answered there and in which exam (0312; graded since 0313). One exam, or every exam when the exam is null (the PYQs home
 *    lists each of the student's exams with where they left off).
 *  - get_my_chapter_answers: per question of one chapter, the student's own
 *    latest answer: right, wrong, or revealed without a pick, and the option
 *    they chose. Marks the cards, counts each topic, finds the topic to open.
 *  - get_exam_pick_counts: how many students chose each exam, by stage. The
 *    exam picker's order. Server only: totals over every profile, so never
 *    granted to a browser.
 *
 * The chapters, questions and profiles are this run's own, so another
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

type ProgressRow = { exam_id: string; chapter_id: string; answered: number; graded: number; right: number; last_at: string };
type AnswerRow = {
  question_id: string;
  subtopic_id: string | null;
  is_right: boolean | null;
  chose: string | null;
  last_at: string;
};
type PickRow = { exam_slug: string; stage: string | null; students: number };

describe.skipIf(!HAS_ENV)("personal PYQs reads (0312)", () => {
  let admin: SupabaseClient;
  let anon: SupabaseClient;
  let client: SupabaseClient;
  const users: string[] = [];
  let me = "";
  let other = "";
  let examId = "";
  const chapter: Record<"a" | "b", string> = { a: "", b: "" };
  let topicA = "";
  const q: Record<string, string> = {};
  const at = (m: number) => new Date(Date.UTC(2026, 10, 1, 10, m)).toISOString();
  const PICK = `pick-${RUN}`;

  beforeAll(async () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    anon = createClient(url, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });

    const mk = async (tag: string) => {
      const c = await admin.auth.admin.createUser({ email: `pyqsme_${tag}_${RUN}@test.local`, password: `Pw-${RUN}-${tag}`, email_confirm: true });
      if (c.error) throw new Error(c.error.message);
      users.push(c.data.user!.id);
      return c.data.user!.id;
    };
    me = await mk("me");
    other = await mk("other");
    client = createClient(url, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
    await mustSignIn("pyqs personal student", client, { email: `pyqsme_me_${RUN}@test.local`, password: `Pw-${RUN}-me` });

    const { data: seed, error: seedErr } = await admin
      .from("questions")
      .select("org_id, exam_id, subject_id")
      .like("content_hash", `${SEED_CONTENT_HASH_PREFIX}%`)
      .limit(1)
      .single();
    if (seedErr || !seed) throw new Error(`need a seed question: ${seedErr?.message}`);
    examId = seed.exam_id;

    const { data: chs, error: chErr } = await admin
      .from("chapters")
      .insert([
        { subject_id: seed.subject_id, name: `PYQs me A ${RUN}` },
        { subject_id: seed.subject_id, name: `PYQs me B ${RUN}` },
      ])
      .select("id, name");
    if (chErr) throw new Error(chErr.message);
    for (const c of chs!) {
      if (c.name.startsWith("PYQs me A")) chapter.a = c.id;
      if (c.name.startsWith("PYQs me B")) chapter.b = c.id;
    }
    const { data: sub, error: subErr } = await admin
      .from("subtopics")
      .insert({ chapter_id: chapter.a, name: `A1 ${RUN}`, order_index: 1 })
      .select("id")
      .single();
    if (subErr) throw new Error(subErr.message);
    topicA = sub.id;

    type Spec = { key: string; ch: string; sub: string | null; vis?: "PUBLIC" | "PRIVATE"; kind?: "pyq" | "practice" };
    const specs: Spec[] = [
      { key: "a1", ch: chapter.a, sub: topicA },
      { key: "a2", ch: chapter.a, sub: topicA },
      { key: "a3", ch: chapter.a, sub: null },
      { key: "a4", ch: chapter.a, sub: topicA },
      { key: "aprivate", ch: chapter.a, sub: topicA, vis: "PRIVATE" },
      { key: "apractice", ch: chapter.a, sub: topicA, kind: "practice" },
      { key: "b1", ch: chapter.b, sub: null },
    ];
    const { data: ins, error: insErr } = await admin
      .from("questions")
      .insert(
        specs.map((s, i) => ({
          org_id: seed.org_id,
          exam_id: seed.exam_id,
          subject_id: seed.subject_id,
          chapter_id: s.ch,
          subtopic_id: s.sub,
          text: `PYQs me fixture ${s.key} ${RUN}`,
          difficulty: "EASY",
          content_hash: `pyqsme-${RUN}-${i}`,
          created_by: me,
          visibility: s.vis ?? "PUBLIC",
          question_kind: s.kind ?? "pyq",
          question_format: "subjective",
          pyq_year: 2025,
          source_row: i + 1,
        }))
      )
      .select("id, text");
    if (insErr) throw new Error(insErr.message);
    for (const r of ins!) q[r.text.split(" ")[3]] = r.id;

    const practiced = (user: string, id: string, m: number, pick?: { chose: string; correct: boolean }) => ({
      user_id: user,
      kind: "question_practiced",
      ref_id: id,
      ref_kind: "question",
      metadata: pick ? { surface: "bank", ...pick } : { surface: "bank" },
      created_at: at(m),
    });
    const { error: actErr } = await admin.from("user_activity").insert([
      practiced(me, q.a1, 1, { chose: "A", correct: false }),
      practiced(me, q.a1, 2, { chose: "C", correct: true }), // latest right, chose C
      practiced(me, q.a2, 3, { chose: "B", correct: false }), // wrong, chose B
      practiced(me, q.a3, 4), // revealed, no pick
      practiced(me, q.a2, 5), // a later reveal does not hide the graded answer
      practiced(me, q.aprivate, 6, { chose: "A", correct: true }), // PRIVATE: never
      practiced(me, q.apractice, 7, { chose: "A", correct: true }), // other kind
      practiced(me, q.b1, 8, { chose: "D", correct: true }), // chapter B, the latest
      practiced(other, q.a4, 9, { chose: "A", correct: true }), // someone else's
    ]);
    if (actErr) throw new Error(actErr.message);

    const { error: profErr } = await admin.from("student_profiles").upsert(
      [
        { user_id: me, target_exams: [PICK], stage: "class-12" },
        { user_id: other, target_exams: [PICK], stage: null },
      ],
      { onConflict: "user_id" }
    );
    if (profErr) throw new Error(profErr.message);
  });

  afterAll(async () => {
    for (const id of [chapter.a, chapter.b].filter(Boolean)) {
      await admin.from("questions").delete().eq("chapter_id", id);
      await admin.from("subtopics").delete().eq("chapter_id", id);
      await admin.from("chapters").delete().eq("id", id);
    }
    for (const id of users) {
      await admin.from("user_activity").delete().eq("user_id", id);
      await admin.from("student_profiles").delete().eq("user_id", id);
      await admin.auth.admin.deleteUser(id);
    }
  });

  const progress = async (db: SupabaseClient, exam: string | null, kind: "pyq" | "practice" = "pyq") => {
    const { data, error } = await db.rpc("get_my_pyq_progress", { p_kind: kind, p_exam_id: exam });
    if (error) throw new Error(error.message);
    return (data ?? []) as ProgressRow[];
  };

  it("counts answered, right and the last answer per chapter of one exam", async () => {
    const rows = await progress(client, examId);
    const a = rows.find((r) => r.chapter_id === chapter.a);
    const b = rows.find((r) => r.chapter_id === chapter.b);
    // A: a1 (right), a2 (wrong), a3 (revealed). Not PRIVATE, not practice, not another student's.
    expect(a).toMatchObject({ exam_id: examId });
    expect(Number(a!.answered)).toBe(3);
    // Graded: a1 and a2 had a pick; a3 was only revealed.
    expect(Number(a!.graded)).toBe(2);
    expect(Number(a!.right)).toBe(1);
    expect(new Date(a!.last_at).toISOString()).toBe(at(5));
    expect(Number(b!.answered)).toBe(1);
    expect(Number(b!.graded)).toBe(1);
    expect(new Date(b!.last_at).toISOString()).toBe(at(8));
  });

  it("covers every exam when the exam is null", async () => {
    const rows = await progress(client, null);
    expect(rows.filter((r) => r.chapter_id === chapter.a || r.chapter_id === chapter.b)).toHaveLength(2);
    expect(rows.every((r) => typeof r.exam_id === "string")).toBe(true);
  });

  it("counts only the kind asked for", async () => {
    const rows = await progress(client, examId, "practice");
    const a = rows.find((r) => r.chapter_id === chapter.a);
    expect(Number(a!.answered)).toBe(1);
    expect(rows.find((r) => r.chapter_id === chapter.b)).toBeUndefined();
  });

  const answers = async (db: SupabaseClient, ch: string, kind: "pyq" | "practice" = "pyq") => {
    const { data, error } = await db.rpc("get_my_chapter_answers", { p_chapter_id: ch, p_kind: kind });
    if (error) throw new Error(error.message);
    return (data ?? []) as AnswerRow[];
  };

  it("gives my latest answer on each question of a chapter", async () => {
    const rows = await answers(client, chapter.a);
    const by = Object.fromEntries(rows.map((r) => [r.question_id, r]));
    expect(Object.keys(by).sort()).toEqual([q.a1, q.a2, q.a3].sort());
    expect(by[q.a1]).toMatchObject({ is_right: true, chose: "C", subtopic_id: topicA });
    // The later reveal (no pick) does not wipe the graded answer.
    expect(by[q.a2]).toMatchObject({ is_right: false, chose: "B" });
    expect(new Date(by[q.a2].last_at).toISOString()).toBe(at(5));
    // Revealed without a pick: answered, neither right nor wrong.
    expect(by[q.a3]).toMatchObject({ is_right: null, chose: null, subtopic_id: null });
  });

  it("never returns another student's answers, a PRIVATE row or the other kind", async () => {
    const ids = (await answers(client, chapter.a)).map((r) => r.question_id);
    expect(ids).not.toContain(q.a4);
    expect(ids).not.toContain(q.aprivate);
    expect(ids).not.toContain(q.apractice);
  });

  it("returns nothing signed out", async () => {
    for (const [fn, args] of [
      ["get_my_pyq_progress", { p_kind: "pyq", p_exam_id: examId }],
      ["get_my_chapter_answers", { p_chapter_id: chapter.a, p_kind: "pyq" }],
    ] as const) {
      const { data, error } = await anon.rpc(fn, args);
      if (!error) expect(data ?? []).toEqual([]);
    }
  });

  it("counts the students who chose each exam, by stage, for the server", async () => {
    const { data, error } = await admin.rpc("get_exam_pick_counts");
    if (error) throw new Error(error.message);
    const mine = ((data ?? []) as PickRow[]).filter((r) => r.exam_slug === PICK);
    expect(mine.find((r) => r.stage === "class-12")?.students).toBe(1);
    expect(mine.find((r) => r.stage === null)?.students).toBe(1);
  });

  it("refuses the pick counts to a browser, signed in or out", async () => {
    for (const db of [anon, client]) {
      const { error } = await db.rpc("get_exam_pick_counts");
      expect(error).not.toBeNull();
    }
  });
});
