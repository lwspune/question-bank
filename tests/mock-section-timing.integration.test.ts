/**
 * A timer per subject, against the test database through the student's own JWT
 * (the routes' client): which attempts get one, which answers the server takes,
 * and the times that must add up (migration 0391).
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { randomUUID } from "node:crypto";
import { mustSignIn } from "./helpers/fixture";
import { testRunId } from "./helpers/runId";
import { getRunnerState, saveAnswer, startOrResumeAttempt } from "@/lib/mocks/service";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY;

const PASSWORD = "mock-section-timing-pw-1234";
const RUN_ID = testRunId();
const Q = [900, 900, 900, 900];
const KEYS = ["reasoning", "general-awareness", "quantitative-aptitude", "english"];

describe.skipIf(!HAS_ENV)("a timer per subject", () => {
  let admin: SupabaseClient;
  let student: SupabaseClient;
  let userId = "";
  let examId = "";
  let madeExam = false;
  let qids: string[] = [];
  const mocks = { y2026: randomUUID(), y2025: randomUUID() };
  const slug = (y: 2025 | 2026) => `mock-section-timing-${y}-${RUN_ID}`;

  const clearAttempts = async () => {
    const { error } = await admin.from("mock_attempts").delete().eq("user_id", userId);
    if (error) throw error;
  };

  /** An attempt with `leftSecs` still on a one-hour clock. */
  async function attemptWith(leftSecs: number, secs: number[] | null): Promise<string> {
    await clearAttempts();
    const expires = Date.now() + leftSecs * 1000;
    const { data, error } = await admin
      .from("mock_attempts")
      .insert({
        mock_id: mocks.y2026,
        user_id: userId,
        started_at: new Date(expires - 3600_000).toISOString(),
        expires_at: new Date(expires).toISOString(),
        section_secs: secs,
      })
      .select("id")
      .single();
    if (error) throw error;
    return data!.id as string;
  }

  const save = (attemptId: string, section: number) =>
    saveAnswer(student, userId, attemptId, {
      questionId: qids[section],
      selectedLabel: "B",
      numericResponse: null,
      isFlagged: false,
      timeSpentSecs: 5,
    });

  beforeAll(async () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    student = createClient(url, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
    const email = `section-timing-${RUN_ID}@test.local`;
    const { data: u, error: uErr } = await admin.auth.admin.createUser({ email, password: PASSWORD, email_confirm: true });
    if (uErr) throw uErr;
    userId = u.user!.id;
    await mustSignIn(email, student, { email, password: PASSWORD });

    const { data: exam } = await admin.from("exams").select("id").eq("name", "SSC CGL").maybeSingle();
    if (exam) examId = exam.id as string;
    else {
      const { data, error } = await admin.from("exams").insert({ name: "SSC CGL" }).select("id").single();
      if (error) throw error;
      examId = data!.id as string;
      madeExam = true;
    }
    const { data: qs } = await admin
      .from("questions")
      .select("id")
      .eq("visibility", "PUBLIC")
      .order("created_at", { ascending: true })
      .limit(4);
    qids = qs!.map((q) => q.id as string);
    expect(qids).toHaveLength(4);
    const { error } = await admin.from("mock_tests").insert(
      ([2026, 2025] as const).map((year) => ({
        id: mocks[`y${year}`],
        slug: slug(year),
        exam_id: examId,
        paper_code: "tier-1",
        source: "pyq",
        scope: "full",
        pyq_year: year,
        title: `Section timing ${year} ${RUN_ID}`,
        duration_secs: 3600,
        marking: { correct: 2, wrong: -0.5 },
        sections: KEYS.map((key) => ({ key, label: key, count: 1 })),
        questions: qids.map((questionId, i) => ({ position: i + 1, questionId, sectionKey: KEYS[i], marks: 2, negMarks: -0.5 })),
        total_questions: 4,
        total_marks: 8,
        status: "published",
      }))
    );
    if (error) throw error;
  });

  afterAll(async () => {
    await admin.from("mock_tests").delete().in("id", Object.values(mocks));
    if (userId) await admin.auth.admin.deleteUser(userId);
    if (madeExam) await admin.from("exams").delete().eq("id", examId);
  });

  it("times a 2026 paper by subject without being asked", async () => {
    await clearAttempts();
    const { attemptId } = await startOrResumeAttempt(student, userId, slug(2026));
    const state = await getRunnerState(student, userId, attemptId);
    expect(state.attempt.sectionSecs).toEqual(Q);
  });

  it("gives an older paper one clock unless asked, and resumes on the clock it started with", async () => {
    await clearAttempts();
    const plain = await startOrResumeAttempt(student, userId, slug(2025));
    expect((await getRunnerState(student, userId, plain.attemptId)).attempt.sectionSecs).toBeNull();
    const again = await startOrResumeAttempt(student, userId, slug(2025), { sectionTimed: true });
    expect(again).toMatchObject({ attemptId: plain.attemptId, resumed: true });
    expect((await getRunnerState(student, userId, again.attemptId)).attempt.sectionSecs).toBeNull();

    await clearAttempts();
    const timed = await startOrResumeAttempt(student, userId, slug(2025), { sectionTimed: true });
    expect((await getRunnerState(student, userId, timed.attemptId)).attempt.sectionSecs).toEqual(Q);
  });

  it("takes an answer only in the open subject", async () => {
    // 40 minutes left: the second subject is open, the first closed 5 minutes ago.
    const id = await attemptWith(2400, Q);
    expect(await save(id, 1)).toEqual({ ok: true });
    expect(await save(id, 0)).toEqual({ ok: false, sectionClosed: true });
    expect(await save(id, 2)).toEqual({ ok: false, sectionClosed: true });
    const { data } = await admin.from("attempt_answers").select("question_id").eq("attempt_id", id);
    expect(data!.map((r) => r.question_id)).toEqual([qids[1]]);
  });

  it("takes a late save just after a subject closes", async () => {
    const id = await attemptWith(2690, Q);
    expect(await save(id, 0)).toEqual({ ok: true });
  });

  it("leaves an attempt on one clock free to answer anywhere", async () => {
    const id = await attemptWith(2400, null);
    expect(await save(id, 0)).toEqual({ ok: true });
    expect(await save(id, 3)).toEqual({ ok: true });
  });

  it("refuses times that do not add up to the attempt, or are not positive", async () => {
    await expect(attemptWith(2400, [900, 900])).rejects.toMatchObject({ code: "23514" });
    await expect(attemptWith(2400, [3600, 900, -900])).rejects.toMatchObject({ code: "23514" });
  });
});
