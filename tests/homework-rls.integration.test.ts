/**
 * Teacher homework in the database (migration 0396).
 *
 * Rules pinned here:
 *   - a draft is invisible to the student; open and closed homework is not
 *   - only an enrolled student can start it, and only while it is open
 *   - after handing it in, a second attempt is refused (the review shows the answers)
 *   - once started it stays readable, even after the assignment is deleted
 *   - another branch's teacher and another institute see nothing
 *   - neither homework nor a mock a teacher set uses the student's free tests;
 *     the same mock not set for them still does
 *   - a teacher in no branch can make a batch, and see its students' progress
 *   - the row's shape: status, scope and org go together
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { randomUUID } from "node:crypto";
import { mustSignIn } from "./helpers/fixture";
import { testRunId } from "./helpers/runId";
import { seedExamId } from "./helpers/seedExam";
import { takeSettingsTurn } from "./helpers/settingsTurn";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY;

const PASSWORD = "homework-rls-pw-1234";
const RUN_ID = testRunId();
const DUE = new Date(Date.now() + 3 * 86_400_000).toISOString();
const EXPIRES = new Date(Date.now() + 30 * 86_400_000).toISOString();
const ROLES = ["admin", "teacher", "other", "outsider", "sam", "nia"] as const;
type Role = (typeof ROLES)[number];

describe.skipIf(!HAS_ENV)("teacher homework RLS (migration 0396)", () => {
  let service: SupabaseClient;
  const ids = {} as Record<Role, string>;
  const c = {} as Record<Role, SupabaseClient>;
  let orgId = "";
  let org2Id = "";
  let examId = "";
  let batchId = "";
  let questionId = "";
  const mocks: string[] = [];
  let saved: { free_mock_limit: number | null; counts_from: string } | null = null;
  let releaseSettings: (() => void) | null = null;

  const mkTest = async (kind: "homework" | "published") => {
    const id = randomUUID();
    const { error } = await service.from("mock_tests").insert({
      id,
      slug: `hw-${kind}-${id.slice(0, 8)}-${RUN_ID}`,
      exam_id: examId,
      paper_code: kind === "homework" ? "homework" : "maths",
      pyq_year: kind === "homework" ? null : 2099,
      source: kind === "homework" ? "practice" : "pyq",
      title: `Homework RLS ${kind} ${RUN_ID}`,
      duration_secs: 2_592_000,
      marking: { correct: 1, wrong: 0 },
      sections: [{ key: "homework", label: "Homework", count: 1 }],
      questions: [{ position: 1, questionId, sectionKey: "homework", marks: 1, negMarks: 0 }],
      total_questions: 1,
      total_marks: 1,
      status: kind,
      scope: kind === "homework" ? "homework" : "full",
      ...(kind === "homework" ? { org_id: orgId } : {}),
    });
    if (error) throw new Error(`mkTest: ${error.message}`);
    mocks.push(id);
    return id;
  };
  const assign = async (mockId: string, state: "draft" | "open" | "closed") => {
    const { data, error } = await c.teacher
      .from("mock_assignments")
      .insert({ batch_id: batchId, mock_id: mockId, due_at: DUE, assigned_by: ids.teacher, state })
      .select("id")
      .single();
    if (error) throw new Error(`assign: ${error.message}`);
    return data.id as string;
  };
  const start = (role: Role, mockId: string) =>
    c[role].from("mock_attempts").insert({ mock_id: mockId, user_id: ids[role], expires_at: EXPIRES }).select("id").single();
  const seen = async (role: Role, mockId: string) =>
    ((await c[role].from("mock_tests").select("id").eq("id", mockId)).data ?? []).length === 1;

  beforeAll(async () => {
    releaseSettings = await takeSettingsTurn("homework-rls.integration");
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    service = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    for (const role of ROLES) {
      const email = `hw-${role}-${RUN_ID}@test.local`;
      const { data } = await service.auth.admin.createUser({ email, password: PASSWORD, email_confirm: true });
      ids[role] = data.user!.id;
      c[role] = createClient(url, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
      await mustSignIn(email, c[role], { email, password: PASSWORD });
    }
    orgId = (await service.from("organizations").insert({ name: `Homework Org ${RUN_ID}` }).select("id").single()).data!.id;
    org2Id = (await service.from("organizations").insert({ name: `Homework Org2 ${RUN_ID}` }).select("id").single()).data!.id;
    await service.from("org_members").insert([
      { user_id: ids.admin, org_id: orgId, role: "ADMIN" },
      { user_id: ids.teacher, org_id: orgId, role: "TEACHER" },
      { user_id: ids.other, org_id: orgId, role: "TEACHER" },
      { user_id: ids.outsider, org_id: org2Id, role: "ADMIN" },
    ]);
    examId = await seedExamId(service);
    questionId = (
      await service.from("questions").select("id").eq("visibility", "PUBLIC").order("created_at", { ascending: true }).limit(1).single()
    ).data!.id;

    // The teacher is in NO branch: their own batch needs none.
    const { data: b, error } = await c.teacher
      .from("batches")
      .insert({ org_id: orgId, name: `Class ${RUN_ID}`, created_by: ids.teacher })
      .select("id")
      .single();
    if (error) throw new Error(`branchless batch: ${error.message}`);
    batchId = b.id;
    await service.from("batch_enrollments").insert({ batch_id: batchId, user_id: ids.sam });

    const { data: s } = await service.from("paywall_settings").select("free_mock_limit, counts_from").single();
    saved = s;
    await service
      .from("paywall_settings")
      .update({ free_mock_limit: 1, counts_from: new Date(Date.now() - 86_400_000).toISOString() })
      .eq("id", true);
  }, 120_000);

  afterAll(async () => {
    try {
      if (saved) await service.from("paywall_settings").update(saved).eq("id", true);
    } finally {
      releaseSettings?.();
    }
    if (mocks.length) await service.from("mock_tests").delete().in("id", mocks);
    for (const o of [orgId, org2Id]) if (o) await service.from("organizations").delete().eq("id", o);
    for (const role of ROLES) if (ids[role]) await service.auth.admin.deleteUser(ids[role]);
  });

  it("a teacher cannot make a branchless batch in someone else's name", async () => {
    const { error } = await c.teacher
      .from("batches")
      .insert({ org_id: orgId, name: `Not mine ${RUN_ID}`, created_by: ids.other });
    expect(error?.code).toBe("42501");
  });

  it("a draft is hidden from the student and cannot be started; opening it changes both", async () => {
    const mock = await mkTest("homework");
    const a = await assign(mock, "draft");
    expect(await seen("teacher", mock)).toBe(true);
    expect(await seen("sam", mock)).toBe(false);
    expect((await c.sam.from("mock_assignments").select("id").eq("id", a)).data).toEqual([]);
    expect((await start("sam", mock)).error).not.toBeNull();

    await c.teacher.from("mock_assignments").update({ state: "open" }).eq("id", a);
    expect(await seen("sam", mock)).toBe(true);
    expect((await start("sam", mock)).error).toBeNull();
  });

  it("a student outside the batch, another teacher and another institute see nothing", async () => {
    const mock = await mkTest("homework");
    await assign(mock, "open");
    for (const role of ["nia", "other", "outsider"] as const) expect(await seen(role, mock)).toBe(false);
    expect(await seen("admin", mock)).toBe(true);
    expect((await start("nia", mock)).error).not.toBeNull();
  });

  it("closed homework cannot be started, but stays readable", async () => {
    const mock = await mkTest("homework");
    await assign(mock, "closed");
    expect(await seen("sam", mock)).toBe(true);
    expect((await start("sam", mock)).error).not.toBeNull();
  });

  it("is handed in once, and the student keeps it after the assignment is deleted", async () => {
    const mock = await mkTest("homework");
    const a = await assign(mock, "open");
    const { data } = await start("sam", mock);
    await service
      .from("mock_attempts")
      .update({ status: "submitted", submitted_at: new Date().toISOString(), score: 1, max_score: 1 })
      .eq("id", data!.id);
    expect((await start("sam", mock)).error?.code).toBe("PT409");
    await c.teacher.from("mock_assignments").delete().eq("id", a);
    expect(await seen("sam", mock)).toBe(true);
  });

  it("homework and a set mock leave the student's free test unused", async () => {
    const homework = await mkTest("homework");
    const setMock = await mkTest("published");
    await assign(homework, "open");
    const setId = await assign(setMock, "open");
    expect((await start("sam", homework)).error).toBeNull();
    expect((await start("sam", setMock)).error).toBeNull();
    // Taking the assignment away later does not charge for it.
    await c.teacher.from("mock_assignments").delete().eq("id", setId);
    expect((await start("sam", await mkTest("published"))).error).toBeNull();
    expect((await start("sam", await mkTest("published"))).error?.code).toBe("PT402");
  });

  it("a mock set for a class still costs a student outside it", async () => {
    const setMock = await mkTest("published");
    await assign(setMock, "open");
    expect((await start("nia", setMock)).error).toBeNull();
    expect((await start("nia", await mkTest("published"))).error?.code).toBe("PT402");
  });

  it("the teacher of a branchless batch sees that student's progress; another teacher does not", async () => {
    expect((await c.teacher.rpc("get_student_performance_for_staff", { p_user_id: ids.sam })).error).toBeNull();
    const { data, error } = await c.other.rpc("get_student_performance_for_staff", { p_user_id: ids.sam });
    expect(error !== null || data === null).toBe(true);
  });

  it("the row's status, scope and institute go together", async () => {
    const mock = await mkTest("homework");
    for (const patch of [{ org_id: null }, { status: "published" }, { scope: "full" }]) {
      expect((await service.from("mock_tests").update(patch).eq("id", mock)).error?.code).toBe("23514");
    }
  });
});
