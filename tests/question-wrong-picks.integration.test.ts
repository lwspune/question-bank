/**
 * Integration test: question_wrong_picks (migrations 0306, 0307) counts, for
 * each wrong option, the STUDENTS who picked it (0307: one student re-picking
 * B six times in drill is one student, not six), from the two places a pick
 * is recorded
 * (QUESTION_PAGES_SPEC.md section 8.8):
 *   - mocks: attempt_answers.selected_label on a non-key option;
 *   - the bank, /board, drill, V: user_activity 'answer_wrong' rows with
 *     metadata.chose (a mock's answer_wrong row carries no `chose`, and the
 *     'question_practiced' twin of every bank pick is NOT counted, so nothing
 *     is counted twice).
 * 0309 adds p_exclude_user: the common trap line asks "do OTHER students
 * pick this?", so the student asking is left out of every count.
 * Fixtures are written on the test project and removed after. Service role, as
 * the page reads it. Skipped when env is missing.
 *
 * The question is this run's OWN (2026-12-12). It used to borrow the first
 * seeded MCQ, which about 15 other test files also write wrong picks on while
 * running alongside this one, so their students (or a leftover from a cut-off
 * run) showed up in the count: PR 4's CI read {B:3,C:1} four times running.
 * On a question nobody else knows, the only picks are the ones written here.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { testRunId } from "./helpers/runId";
import { seedExamId } from "./helpers/seedExam";

const RUN_ID = testRunId();

const HAS_ENV = !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.SUPABASE_SERVICE_ROLE_KEY;

describe.skipIf(!HAS_ENV)("question_wrong_picks", () => {
  let admin: SupabaseClient;
  let anon: SupabaseClient;
  let questionId: string;
  let key: string;
  let wrong: string[];
  let userId: string;
  let userId2: string;
  let orgId: string | undefined;
  let chapterId: string | undefined;
  const activityIds: string[] = [];

  beforeAll(async () => {
    admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
    anon = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
    const { data: u, error: ue } = await admin.auth.admin.createUser({
      email: `wrong-picks-${RUN_ID}@test.local`,
      password: `pw-${Math.random()}`,
      email_confirm: true,
    });
    if (ue) throw new Error(ue.message);
    userId = u.user!.id;
    const { data: u2, error: ue2 } = await admin.auth.admin.createUser({
      email: `wrong-picks-2-${RUN_ID}@test.local`,
      password: `pw-${Math.random()}`,
      email_confirm: true,
    });
    if (ue2) throw new Error(ue2.message);
    userId2 = u2.user!.id;

    // This run's own MCQ: A is the key, B, C and D are wrong.
    const examId = await seedExamId(admin);
    const { data: sub, error: sbe } = await admin.from("subjects").select("id").eq("exam_id", examId).limit(1).single();
    if (sbe) throw new Error(sbe.message);
    const { data: org, error: oe } = await admin.from("organizations").insert({ name: `wrong-picks-${RUN_ID}` }).select("id").single();
    if (oe) throw new Error(oe.message);
    orgId = org.id as string;
    const { data: ch, error: che } = await admin
      .from("chapters")
      .insert({ subject_id: sub.id, name: `Wrong picks ${RUN_ID}` })
      .select("id")
      .single();
    if (che) throw new Error(che.message);
    chapterId = ch.id as string;
    const { data: q, error: qe } = await admin
      .from("questions")
      .insert({
        org_id: orgId,
        exam_id: examId,
        subject_id: sub.id,
        chapter_id: chapterId,
        text: `Wrong picks test question ${RUN_ID}`,
        difficulty: "EASY",
        content_hash: `wrong-picks-${RUN_ID}`,
        created_by: userId,
        visibility: "PUBLIC",
      })
      .select("id")
      .single();
    if (qe) throw new Error(qe.message);
    questionId = q.id as string;
    const { error: ope } = await admin.from("options").insert(
      ["A", "B", "C", "D"].map((label) => ({ question_id: questionId, label, text: `Option ${label}`, is_correct: label === "A" })),
    );
    if (ope) throw new Error(ope.message);
    key = "A";
    wrong = ["B", "C", "D"];

    const rows = [
      // Student 1 picks the first wrong option three times (bank, drill, drill): ONE student.
      { kind: "answer_wrong", ref_id: questionId, metadata: { source: "bank", chose: wrong[0] }, user_id: userId },
      { kind: "answer_wrong", ref_id: questionId, metadata: { source: "drill", chose: wrong[0] }, user_id: userId },
      { kind: "answer_wrong", ref_id: questionId, metadata: { source: "drill", chose: wrong[0] }, user_id: userId },
      // Student 2 picks the first wrong option once and the second once.
      { kind: "answer_wrong", ref_id: questionId, metadata: { source: "bank", chose: wrong[0] }, user_id: userId2 },
      { kind: "answer_wrong", ref_id: questionId, metadata: { source: "drill", chose: wrong[1] }, user_id: userId2 },
      // Not counted: a mock's answer_wrong (no chose), the bank pick's question_practiced twin, a pick of the key.
      { kind: "answer_wrong", ref_id: questionId, metadata: {}, user_id: userId },
      { kind: "question_practiced", ref_id: questionId, metadata: { chose: wrong[1], correct: false }, user_id: userId },
      { kind: "answer_wrong", ref_id: questionId, metadata: { source: "bank", chose: key }, user_id: userId },
    ];
    const { data: ins, error: ie } = await admin.from("user_activity").insert(rows).select("id");
    if (ie) throw new Error(ie.message);
    activityIds.push(...(ins ?? []).map((r) => r.id as string));
  });

  afterAll(async () => {
    if (activityIds.length) await admin.from("user_activity").delete().in("id", activityIds);
    // The question first: it names userId as its author, which blocks deleting that user.
    if (questionId) await admin.from("questions").delete().eq("id", questionId);
    if (userId) await admin.auth.admin.deleteUser(userId);
    if (userId2) await admin.auth.admin.deleteUser(userId2);
    if (chapterId) await admin.from("chapters").delete().eq("id", chapterId);
    if (orgId) await admin.from("organizations").delete().eq("id", orgId);
  });

  it("counts each wrong option's students once, never the key", async () => {
    // Only this run's two students picked on this question: B twice (one each), C once.
    const expected = new Map([
      [wrong[0], 2],
      [wrong[1], 1],
    ]);

    const { data, error } = await admin.rpc("question_wrong_picks", { p_question_ids: [questionId] });
    expect(error).toBeNull();
    const got = new Map(((data ?? []) as { question_id: string; label: string; picks: number }[]).map((r) => [r.label, r.picks]));
    expect(got.has(key)).toBe(false);
    expect(Object.fromEntries(got)).toEqual(Object.fromEntries(expected));
  });

  it("leaves out the student named in p_exclude_user, and only that student", async () => {
    const read = async (exclude?: string) => {
      const args = exclude ? { p_question_ids: [questionId], p_exclude_user: exclude } : { p_question_ids: [questionId] };
      const { data, error } = await admin.rpc("question_wrong_picks", args);
      expect(error).toBeNull();
      return new Map(((data ?? []) as { label: string; picks: number }[]).map((r) => [r.label, r.picks]));
    };
    const all = await read();
    const without2 = await read(userId2);
    // Student 2 picked wrong[0] and wrong[1]: each count drops by one.
    expect(without2.get(wrong[0]) ?? 0).toBe((all.get(wrong[0]) ?? 0) - 1);
    expect(without2.get(wrong[1]) ?? 0).toBe((all.get(wrong[1]) ?? 0) - 1);
  });

  it("is service-role only", async () => {
    const { error } = await anon.rpc("question_wrong_picks", { p_question_ids: [questionId] });
    expect(error).not.toBeNull();
  });
});
