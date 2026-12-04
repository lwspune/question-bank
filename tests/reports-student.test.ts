/**
 * Students report questions (2026-12-04, migration 0314).
 *
 * Until now only org staff could: the route asked getSessionMember, which is
 * null for a student, and every page told the dialog "not signed in". The
 * database already let any signed-in user insert their own report; 0314 adds
 * a cap of 30 reports a student in 24 hours (staff exempt), so opening the
 * door cannot flood the triage queue.
 *
 * Runs against the TEST project. Skipped when env is missing.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { createReport } from "@/lib/reports/createReport";
import { REPORTS_PER_DAY } from "@/lib/reports/types";
import { mustSignIn } from "./helpers/fixture";
import { testRunId } from "./helpers/runId";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY;

const PASSWORD = "reports-student-pw-1234";
const RUN_ID = testRunId();
const STUDENT = `rep-student-${RUN_ID}@test.local`;
const TEACHER = `rep-teacher-${RUN_ID}@test.local`;

describe.skipIf(!HAS_ENV)("student question reports + daily cap", () => {
  let admin: SupabaseClient;
  let studentClient: SupabaseClient;
  let teacherClient: SupabaseClient;
  let studentId: string;
  let teacherId: string;
  let orgId: string;
  const questionIds: string[] = [];

  beforeAll(async () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
    admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });

    const { data: org } = await admin.from("organizations").insert({ name: `RepStudent Org ${RUN_ID}` }).select("id").single();
    orgId = org!.id;
    const [{ data: s }, { data: t }] = await Promise.all([
      admin.auth.admin.createUser({ email: STUDENT, password: PASSWORD, email_confirm: true }),
      admin.auth.admin.createUser({ email: TEACHER, password: PASSWORD, email_confirm: true }),
    ]);
    studentId = s.user!.id;
    teacherId = t.user!.id;
    await admin.from("org_members").insert({ org_id: orgId, user_id: teacherId, role: "TEACHER" });

    const { data: ex } = await admin.from("exams").select("id").limit(1).single();
    const { data: sb } = await admin.from("subjects").select("id").eq("exam_id", ex!.id).limit(1).single();
    const { data: ch } = await admin.from("chapters").select("id").eq("subject_id", sb!.id).limit(1).single();
    const { data: qs, error } = await admin
      .from("questions")
      .insert(
        [0, 1].map((i) => ({
          org_id: orgId,
          exam_id: ex!.id,
          subject_id: sb!.id,
          chapter_id: ch!.id,
          text: `reports-student ${RUN_ID} ${i}`,
          difficulty: "EASY",
          content_hash: `reports-student-${RUN_ID}-${i}`,
          created_by: teacherId,
          visibility: "PUBLIC",
        }))
      )
      .select("id");
    if (error) throw new Error(error.message);
    questionIds.push(...qs!.map((q) => q.id as string));

    studentClient = createClient(url, anon, { auth: { persistSession: false } });
    teacherClient = createClient(url, anon, { auth: { persistSession: false } });
    await mustSignIn(STUDENT, studentClient, { email: STUDENT, password: PASSWORD });
    await mustSignIn(TEACHER, teacherClient, { email: TEACHER, password: PASSWORD });
  });

  afterAll(async () => {
    if (questionIds.length) {
      await admin.from("question_reports").delete().in("question_id", questionIds);
      await admin.from("questions").delete().in("id", questionIds);
    }
    if (orgId) await admin.from("organizations").delete().eq("id", orgId);
    if (studentId) await admin.auth.admin.deleteUser(studentId);
    if (teacherId) await admin.auth.admin.deleteUser(teacherId);
  });

  it("a student with no org files a report on a PUBLIC question", async () => {
    const r = await createReport(studentClient, {
      questionId: questionIds[0],
      reportedBy: studentId,
      category: "wrong-answer",
      details: "Key says B, working gives C",
    });
    expect(r.kind).toBe("ok");
  });

  it("refuses a student's report past the daily cap, with its own result", async () => {
    // Fill the student's day with resolved reports (only OPEN ones are unique
    // per question), so the next is one over the cap.
    const filler = Array.from({ length: REPORTS_PER_DAY - 1 }, () => ({
      question_id: questionIds[1],
      reported_by: studentId,
      org_id: orgId,
      category: "other",
      status: "resolved",
    }));
    const { error: fillErr } = await admin.from("question_reports").insert(filler);
    expect(fillErr).toBeNull();

    const r = await createReport(studentClient, {
      questionId: questionIds[1],
      reportedBy: studentId,
      category: "typo-or-formatting",
      details: null,
    });
    expect(r.kind).toBe("daily_limit");
  });

  it("staff are not capped", async () => {
    const filler = Array.from({ length: REPORTS_PER_DAY }, () => ({
      question_id: questionIds[1],
      reported_by: teacherId,
      org_id: orgId,
      category: "other",
      status: "resolved",
    }));
    const { error: fillErr } = await admin.from("question_reports").insert(filler);
    expect(fillErr).toBeNull();
    const r = await createReport(teacherClient, {
      questionId: questionIds[1],
      reportedBy: teacherId,
      category: "other",
      details: null,
    });
    expect(r.kind).toBe("ok");
  });
});
