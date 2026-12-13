/**
 * The server refuses a "time is up" its own clock does not agree with
 * (2026-12-10). A phone whose clock ran 15+ minutes fast read zero on the
 * countdown at once and auto-submitted with reason "expired"; submitAttempt
 * took the phone's word and graded a blank attempt. 24 attempts by 7 students
 * since 2026-09-07, one of them a 2-hour paper lost after 6 seconds.
 *
 * Rules pinned here, against the test database through the student's own JWT
 * (the route's client):
 *   - an "expired" submit with more than EXPIRED_SUBMIT_GRACE_SECS left is
 *     refused with EarlyExpiryError (409) carrying the real seconds left, and
 *     the attempt stays in_progress with nothing graded
 *   - a manual submit of that same open attempt grades as 'submitted'
 *   - an "expired" submit after the end time grades as 'expired'
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { randomUUID } from "node:crypto";
import { mustSignIn } from "./helpers/fixture";
import { testRunId } from "./helpers/runId";
import { seedExamId } from "./helpers/seedExam";
import { submitAttempt, EarlyExpiryError } from "@/lib/mocks/service";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY;

const PASSWORD = "mock-early-expiry-pw-1234";
const RUN_ID = testRunId();

describe.skipIf(!HAS_ENV)("submitAttempt refuses an early 'time is up'", () => {
  let admin: SupabaseClient;
  let student: SupabaseClient;
  let userId = "";
  const mockId = randomUUID();

  /** An attempt started `startedAgoMs` ago with `durationMs` on the clock. */
  async function startAttempt(startedAgoMs: number, durationMs: number): Promise<string> {
    const started = Date.now() - startedAgoMs;
    const { data, error } = await admin
      .from("mock_attempts")
      .insert({
        mock_id: mockId,
        user_id: userId,
        started_at: new Date(started).toISOString(),
        expires_at: new Date(started + durationMs).toISOString(),
      })
      .select("id")
      .single();
    if (error) throw error;
    return data!.id as string;
  }

  async function statusOf(id: string): Promise<string> {
    const { data } = await admin.from("mock_attempts").select("status").eq("id", id).single();
    return data!.status as string;
  }

  beforeAll(async () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    student = createClient(url, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });

    const email = `early-expiry-${RUN_ID}@test.local`;
    const { data: u } = await admin.auth.admin.createUser({ email, password: PASSWORD, email_confirm: true });
    userId = u.user!.id;
    await mustSignIn(email, student, { email, password: PASSWORD });

    const exam = { id: await seedExamId(admin) };
    const { data: q } = await admin
      .from("questions")
      .select("id")
      .eq("visibility", "PUBLIC")
      .order("created_at", { ascending: true })
      .limit(1)
      .single();
    const { error } = await admin.from("mock_tests").insert({
      id: mockId,
      slug: `mock-early-expiry-${RUN_ID}`,
      scope: "sectional",
      exam_id: exam!.id,
      paper_code: "maths",
      pyq_year: 2099,
      title: `Mock early expiry ${RUN_ID}`,
      duration_secs: 900,
      marking: { correct: 1, wrong: 0 },
      sections: [{ key: "mathematics", label: "Mathematics", count: 1 }],
      questions: [{ position: 1, questionId: q!.id, sectionKey: "mathematics", marks: 1, negMarks: 0 }],
      total_questions: 1,
      total_marks: 1,
      status: "published",
    });
    if (error) throw error;
  });

  afterAll(async () => {
    // Deleting the mock cascades its attempts; deleting the user cascades the rest.
    await admin.from("mock_tests").delete().eq("id", mockId);
    if (userId) await admin.auth.admin.deleteUser(userId);
  });

  // One open attempt per student per test (mock_attempts_one_active): the
  // refused attempt stays open, and the next test submits it by hand.
  let refusedId = "";

  it("refuses an 'expired' submit 2 seconds into a 15-minute test and leaves it open", async () => {
    const id = await startAttempt(2_000, 15 * 60_000);
    refusedId = id;
    const err = await submitAttempt(student, userId, id, "expired").catch((e: unknown) => e);
    expect(err).toBeInstanceOf(EarlyExpiryError);
    expect((err as EarlyExpiryError).status).toBe(409);
    const left = (err as EarlyExpiryError).remainingSecs;
    // About 898 s are left. The lower bound allows a minute for a slow test
    // database (CI saw 884 on 2026-12-12), and still proves the error carries
    // the real time left, far above the 30 s grace.
    expect(left).toBeGreaterThan(840);
    expect(left).toBeLessThanOrEqual(900);
    expect(await statusOf(id)).toBe("in_progress");
  });

  it("still grades a manual submit of that same open attempt", async () => {
    expect(refusedId).not.toBe("");
    const res = await submitAttempt(student, userId, refusedId, "manual");
    expect(res.status).toBe("submitted");
    expect(await statusOf(refusedId)).toBe("submitted");
  });

  it("grades an 'expired' submit once the time is really up", async () => {
    const id = await startAttempt(16 * 60_000, 15 * 60_000);
    const res = await submitAttempt(student, userId, id, "expired");
    expect(res.status).toBe("expired");
    expect(await statusOf(id)).toBe("expired");
  });
});
