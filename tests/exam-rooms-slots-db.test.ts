/**
 * Integration test for three circle questions a day (migration 0304), against
 * the TEST project (tests/setup.ts refuses prod):
 *
 * - post_exam_room_daily_if_missing(slug, question, body, since) posts only
 *   when the room has no team question since `since` (the slot's start), so a
 *   re-run of a slot never posts twice; a later slot posts again, the new one
 *   pinned and the earlier one kept in the chat;
 * - the three-argument form (one a day, used by code deployed before 0304)
 *   still works;
 * - question_answer_tally pools every answer to a question (circles, mocks,
 *   question_practiced activity with a verdict, classroom tracker stats on the
 *   current content hash), aggregated in Postgres. Rows without a verdict
 *   (a /guide view) count for nothing.
 *
 * Skipped when env is missing.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { randomUUID } from "node:crypto";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { testRunId } from "./helpers/runId";
import { seedExamId } from "./helpers/seedExam";
import { SEED_CONTENT_HASH_PREFIX } from "./helpers/testdb";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY;

const RUN_ID = testRunId();
const ROOM = `test-slots-${RUN_ID}`;
const ROOM2 = `test-slots-b-${RUN_ID}`;

describe.skipIf(!HAS_ENV)("exam room daily slots + answer tally (0304)", () => {
  let admin: SupabaseClient;
  const users: string[] = [];
  let questionId = "";
  let otherQuestionId = "";
  const ownQuestions: string[] = [];
  let mockId = "";

  const teamPosts = (slug: string) =>
    admin.from("exam_room_messages").select("id, pinned").eq("exam_slug", slug).eq("author_kind", "team").order("id");

  beforeAll(async () => {
    admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    for (const who of ["a", "b", "c"]) {
      const { data, error } = await admin.auth.admin.createUser({ email: `rooms-slots-${who}-${RUN_ID}@test.local`, email_confirm: true });
      if (error || !data.user) throw new Error(`createUser failed: ${error?.message}`);
      users.push(data.user.id);
    }
    const rooms = await admin.from("exam_rooms").insert([
      { exam_slug: ROOM, open: true },
      { exam_slug: ROOM2, open: true },
    ]);
    if (rooms.error) throw new Error(rooms.error.message);
    // Two questions of this run's own. The tally counts EVERY answer to a question, and
    // other files answer the seed questions (circles, mocks, practice) while this runs, so
    // a borrowed seed question gave 17 + whatever they wrote (2026-12-05). The seed row
    // lends only its taxonomy; the copies carry no seed prefix, so a killed run's are swept.
    const { data: seed, error: seedErr } = await admin
      .from("questions")
      .select("org_id, exam_id, subject_id, chapter_id, subtopic_id, created_by")
      .eq("question_format", "mcq")
      .like("content_hash", `${SEED_CONTENT_HASH_PREFIX}%`)
      .order("id")
      .limit(1)
      .single();
    if (seedErr || !seed) throw new Error(`need a seed MCQ: ${seedErr?.message}`);
    for (const n of [1, 2]) {
      const { data: q, error: qErr } = await admin
        .from("questions")
        .insert({ ...seed, text: `slots-test ${RUN_ID} question ${n}`, difficulty: "EASY", content_hash: `slots-test-${RUN_ID}-q${n}` })
        .select("id")
        .single();
      if (qErr || !q) throw new Error(`question ${n}: ${qErr?.message}`);
      ownQuestions.push(q.id as string);
      const { error: oErr } = await admin
        .from("options")
        .insert(["A", "B", "C", "D"].map((label) => ({ question_id: q.id, label, text: label, is_correct: label === "A" })));
      if (oErr) throw new Error(`options ${n}: ${oErr.message}`);
    }
    [questionId, otherQuestionId] = ownQuestions;
  });

  afterAll(async () => {
    if (!admin) return;
    await admin.from("user_activity").delete().like("dedupe_key", `slots-test-${RUN_ID}-%`);
    await admin.from("question_item_stats").delete().like("source_ref", `slots-test-${RUN_ID}-%`);
    await admin.from("exam_rooms").delete().in("exam_slug", [ROOM, ROOM2]); // cascades
    if (mockId) await admin.from("mock_tests").delete().eq("id", mockId); // cascades to attempts and answers
    if (ownQuestions.length) await admin.from("questions").delete().in("id", ownQuestions); // cascades to options
    for (const id of users) await admin.auth.admin.deleteUser(id);
  });

  it("posts once per slot, and a later slot posts again with the newest pinned", async () => {
    const slotA = new Date(Date.now() - 60_000).toISOString();
    const first = await admin.rpc("post_exam_room_daily_if_missing", { p_exam_slug: ROOM, p_question_id: questionId, p_body: "Q1", p_since: slotA });
    expect(first.error).toBeNull();
    expect(first.data).not.toBeNull();

    const rerun = await admin.rpc("post_exam_room_daily_if_missing", { p_exam_slug: ROOM, p_question_id: questionId, p_body: "Q1 again", p_since: slotA });
    expect(rerun.error).toBeNull();
    expect(rerun.data).toBeNull();

    // The next slot starts after the first post.
    const slotB = new Date(Date.now() + 1_000).toISOString();
    await new Promise((r) => setTimeout(r, 1_500));
    const second = await admin.rpc("post_exam_room_daily_if_missing", { p_exam_slug: ROOM, p_question_id: otherQuestionId, p_body: "Q2", p_since: slotB });
    expect(second.error).toBeNull();
    expect(second.data).not.toBeNull();

    const { data } = await teamPosts(ROOM);
    expect(data).toEqual([
      { id: first.data, pinned: false },
      { id: second.data, pinned: true },
    ]);
  });

  it("keeps the three-argument form: one a day", async () => {
    const first = await admin.rpc("post_exam_room_daily_if_missing", { p_exam_slug: ROOM2, p_question_id: questionId, p_body: "Q1" });
    expect(first.error).toBeNull();
    expect(first.data).not.toBeNull();
    const second = await admin.rpc("post_exam_room_daily_if_missing", { p_exam_slug: ROOM2, p_question_id: otherQuestionId, p_body: "Q2" });
    expect(second.error).toBeNull();
    expect(second.data).toBeNull();
  });

  it("tallies every answer to a question: circles, mocks, practice activity, classroom stats", async () => {
    for (const [i, u] of users.entries()) {
      const slug = i === 2 ? ROOM2 : ROOM;
      expect((await admin.from("exam_room_members").insert({ exam_slug: slug, user_id: u, display_name: `Slot Tester ${i}` })).error).toBeNull();
    }
    const { data: opts } = await admin.from("options").select("id, label, is_correct").eq("question_id", questionId);
    const right = opts!.find((o) => o.is_correct)!;
    const wrong = opts!.find((o) => !o.is_correct)!;

    // Circles: two answers in one room, one in the other (both post this question). 2 right of 3.
    const { data: posts } = await admin.from("exam_room_messages").select("id, exam_slug").eq("question_id", questionId).in("exam_slug", [ROOM, ROOM2]);
    const inRoom = posts!.find((p) => p.exam_slug === ROOM)!.id;
    const inRoom2 = posts!.find((p) => p.exam_slug === ROOM2)!.id;
    for (const a of [
      { message_id: inRoom, user_id: users[0], option_id: right.id },
      { message_id: inRoom, user_id: users[1], option_id: wrong.id },
      { message_id: inRoom2, user_id: users[2], option_id: right.id },
    ])
      expect((await admin.from("exam_room_answers").insert({ ...a, correct: false })).error).toBeNull();

    // Practice activity: right, wrong, and one with no verdict that must not count. 1 right of 2.
    const act = (correct: boolean | null, n: number) => ({
      user_id: users[0],
      kind: "question_practiced",
      ref_kind: "question",
      ref_id: questionId,
      metadata: correct === null ? { surface: "guide" } : { surface: "bank", correct },
      dedupe_key: `slots-test-${RUN_ID}-${n}`,
    });
    expect((await admin.from("user_activity").insert([act(true, 1), act(false, 2), act(null, 3)])).error).toBeNull();

    // Classroom tracker stats: 10 attempts, 4 right, on the question as it stands; a row
    // measured on an older text must not count. 4 right of 10.
    const { data: qRow } = await admin.from("questions").select("content_hash, org_id").eq("id", questionId).single();
    const stat = (ref: string, hash: string) => ({
      question_id: questionId,
      source: "tracker",
      source_ref: `slots-test-${RUN_ID}-${ref}`,
      org_id: qRow!.org_id,
      seen: 10,
      attempted: 10,
      correct: 4,
      skipped: 0,
      measured_content_hash: hash,
      measured_at: new Date().toISOString(),
    });
    expect((await admin.from("question_item_stats").insert([stat("now", qRow!.content_hash as string), stat("old", "stale-hash")])).error).toBeNull();

    // Mocks: two answered attempts (one right, one wrong) and one left blank, which must not count. 1 right of 2.
    const exam = { id: await seedExamId(admin) };
    const { data: mock, error: mockErr } = await admin
      .from("mock_tests")
      .insert({
        id: randomUUID(),
        slug: `slots-test-${RUN_ID}`,
        exam_id: exam!.id,
        paper_code: "maths",
        pyq_year: 2099,
        title: `Slots test ${RUN_ID}`,
        duration_secs: 600,
        marking: { correct: 1, wrong: 0 },
        sections: [{ key: "s", label: "S", count: 1 }],
        questions: [{ position: 1, questionId, sectionKey: "s", marks: 1, negMarks: 0 }],
        total_questions: 1,
        total_marks: 1,
        status: "draft",
      })
      .select("id")
      .single();
    expect(mockErr).toBeNull();
    mockId = mock!.id as string;
    const expires = new Date(Date.now() + 3_600_000).toISOString();
    for (const [u, label] of [
      [users[0], right.label],
      [users[1], wrong.label],
      [users[2], null],
    ] as const) {
      const { data: at, error: atErr } = await admin.from("mock_attempts").insert({ mock_id: mockId, user_id: u, expires_at: expires }).select("id").single();
      expect(atErr).toBeNull();
      expect((await admin.from("attempt_answers").insert({ attempt_id: at!.id, question_id: questionId, selected_label: label })).error).toBeNull();
    }

    const before = await admin.rpc("question_answer_tally", { p_question_ids: [questionId, otherQuestionId] });
    expect(before.error).toBeNull();
    const byQ = new Map((before.data as { question_id: string; answered: number; correct: number }[]).map((r) => [r.question_id, r]));
    // The database decides a circle answer's `correct` (exam_room_answer_guard), whatever the insert said.
    // 2 of 3 (circles) + 1 of 2 (activity) + 4 of 10 (tracker, current text only) + 1 of 2 (mocks).
    expect(byQ.get(questionId)).toMatchObject({ answered: 17, correct: 8 });
    expect(byQ.has(otherQuestionId)).toBe(false);
  });
});
