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
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { testRunId } from "./helpers/runId";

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
  const activityIds: string[] = [];

  beforeAll(async () => {
    admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
    anon = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
    // A seeded MCQ with options; one we can attach activity rows to.
    const { data, error } = await admin
      .from("options")
      .select("question_id, label, is_correct")
      .limit(400);
    if (error) throw new Error(error.message);
    const byQ = new Map<string, { label: string; is_correct: boolean }[]>();
    for (const o of data ?? []) byQ.set(o.question_id, [...(byQ.get(o.question_id) ?? []), o]);
    const [qid, opts] = [...byQ.entries()].find(([, os]) => os.length >= 3 && os.filter((o) => o.is_correct).length === 1)!;
    questionId = qid;
    key = opts.find((o) => o.is_correct)!.label;
    wrong = opts.filter((o) => !o.is_correct).map((o) => o.label).sort();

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
    if (userId) await admin.auth.admin.deleteUser(userId);
    if (userId2) await admin.auth.admin.deleteUser(userId2);
  });

  it("counts each wrong option's students once, never the key", async () => {
    // Mock picks already in the seed are part of the truth too: read them as the oracle, by student.
    const { data: mock, error: me } = await admin
      .from("attempt_answers")
      .select("selected_label, attempt:mock_attempts!inner(user_id)")
      .eq("question_id", questionId)
      .not("selected_label", "is", null);
    if (me) throw new Error(me.message);
    const students = new Map<string, Set<string>>([
      [wrong[0], new Set([userId, userId2])],
      [wrong[1], new Set([userId2])],
    ]);
    for (const m of (mock ?? []) as unknown as { selected_label: string; attempt: { user_id: string } | { user_id: string }[] }[]) {
      const l = m.selected_label;
      const who = Array.isArray(m.attempt) ? m.attempt[0]?.user_id : m.attempt.user_id;
      if (l !== key && wrong.includes(l) && who) students.set(l, (students.get(l) ?? new Set()).add(who));
    }
    const expected = new Map([...students].map(([l, set]) => [l, set.size]));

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
