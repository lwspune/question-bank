/**
 * Homework end to end through its own service (migration 0396): a teacher sets
 * marked and written questions, a student answers some and hands in, another
 * leaves it half done until the teacher closes it, and the report says so.
 */
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { mustSignIn } from "./helpers/fixture";
import { testRunId } from "./helpers/runId";
import { getAttemptReview, saveAnswer, startOrResumeAttempt, submitAttempt } from "@/lib/mocks/service";
import {
  createHomework,
  deleteSetWork,
  listSetWork,
  loadAssignmentReport,
  loadPickedQuestions,
  setAssignmentState,
} from "@/lib/homework/service";
import { homeworkSlug } from "@/lib/homework/core";
import type { OptionLabel } from "@/lib/mocks/answers";

vi.mock("server-only", () => ({}));

const HAS_ENV = !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.SUPABASE_SERVICE_ROLE_KEY;
const RUN = testRunId();
const PASSWORD = "homework-flow-pw-1234";
const ROLES = ["teacher", "sam", "nia", "tom"] as const;
type Role = (typeof ROLES)[number];

describe.skipIf(!HAS_ENV)("homework, set to closed", () => {
  let admin: SupabaseClient;
  const ids = {} as Record<Role, string>;
  const c = {} as Record<Role, SupabaseClient>;
  let orgId = "";
  let batchId = "";
  let written = "";
  let mcqs: { id: string; right: string; wrong: string }[] = [];
  let assignmentId = "";
  let slug = "";
  let mockId = "";

  beforeAll(async () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    for (const role of ROLES) {
      const email = `hwflow-${role}-${RUN}@test.local`;
      ids[role] = (await admin.auth.admin.createUser({ email, password: PASSWORD, email_confirm: true })).data.user!.id;
      c[role] = createClient(url, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
      await mustSignIn(email, c[role], { email, password: PASSWORD });
    }
    orgId = (await admin.from("organizations").insert({ name: `Homework Flow ${RUN}` }).select("id").single()).data!.id;
    await admin.from("org_members").insert({ user_id: ids.teacher, org_id: orgId, role: "TEACHER" });
    batchId = (
      await c.teacher.from("batches").insert({ org_id: orgId, name: `Flow ${RUN}`, created_by: ids.teacher }).select("id").single()
    ).data!.id;
    await admin.from("batch_enrollments").insert(["sam", "nia", "tom"].map((r) => ({ batch_id: batchId, user_id: ids[r as Role] })));

    const { data: qs, error } = await admin
      .from("questions")
      .select("*, options(label, is_correct)")
      .eq("visibility", "PUBLIC")
      .eq("question_format", "mcq")
      .is("cancelled_note", null)
      .order("created_at", { ascending: true })
      .limit(2);
    if (error) throw new Error(error.message);
    mcqs = (qs ?? []).map((q) => {
      const o = q.options as { label: string; is_correct: boolean }[];
      return { id: q.id, right: o.find((x) => x.is_correct)!.label, wrong: o.find((x) => !x.is_correct)!.label };
    });
    const { options: _options, id: _id, created_at: _c, updated_at: _u, search_vector: _s, ...row } = qs![0];
    const { data: w, error: wErr } = await admin
      .from("questions")
      .insert({ ...row, text: `Explain the flow. (${RUN})`, question_format: "subjective", solution: "Model answer.", content_hash: `hw-flow-${RUN}` })
      .select("id")
      .single();
    if (wErr) throw new Error(wErr.message);
    written = w.id;
  }, 60_000);

  afterAll(async () => {
    if (!admin) return;
    if (orgId) {
      const { data: tests } = await admin.from("mock_tests").select("id").eq("org_id", orgId);
      const tids = (tests ?? []).map((t) => t.id);
      if (tids.length) {
        await admin.from("mock_attempts").delete().in("mock_id", tids);
        await admin.from("mock_assignments").delete().in("mock_id", tids);
        await admin.from("mock_tests").delete().in("id", tids);
      }
      await admin.from("batches").delete().eq("org_id", orgId);
    }
    for (const role of ROLES) {
      if (!ids[role]) continue;
      await admin.from("user_activity").delete().eq("user_id", ids[role]);
      await admin.from("org_members").delete().eq("user_id", ids[role]);
      await admin.auth.admin.deleteUser(ids[role]);
    }
    if (orgId) await admin.from("organizations").delete().eq("id", orgId);
    if (written) await admin.from("questions").delete().eq("id", written);
  });

  const input = (state: "draft" | "open", questionIds: string[], title = "Flow homework") => ({
    title,
    questionIds,
    batchIds: [batchId],
    dueAt: new Date(Date.now() + 2 * 86_400_000).toISOString(),
    note: null,
    state,
  });

  const pick = (role: Role, attemptId: string, questionId: string, label: string) =>
    saveAnswer(c[role], ids[role], attemptId, {
      questionId,
      selectedLabel: label as OptionLabel,
      numericResponse: null,
      isFlagged: false,
      timeSpentSecs: 5,
    });

  it("a teacher sets it, in the order picked", async () => {
    const picked = await loadPickedQuestions(c.teacher, [mcqs[1].id, written, mcqs[0].id]);
    expect(picked.map((p) => p.id)).toEqual([mcqs[1].id, written, mcqs[0].id]);
    const res = await createHomework(c.teacher, admin, { orgId, userId: ids.teacher }, input("draft", [mcqs[0].id, mcqs[1].id, written]));
    if (!res.ok) throw new Error(res.error);
    assignmentId = res.assignmentIds[0];
    mockId = (await admin.from("mock_assignments").select("mock_id").eq("id", assignmentId).single()).data!.mock_id;
    slug = homeworkSlug(mockId);
    await expect(startOrResumeAttempt(c.sam, ids.sam, slug)).rejects.toMatchObject({ status: 404 });
    expect(await setAssignmentState(c.teacher, admin, assignmentId, "open")).toBe(true);
  });

  it("a student answers and hands in; the written question carries no marks", async () => {
    const { attemptId } = await startOrResumeAttempt(c.sam, ids.sam, slug);
    await pick("sam", attemptId, mcqs[0].id, mcqs[0].right);
    await pick("sam", attemptId, mcqs[1].id, mcqs[1].wrong);
    await submitAttempt(c.sam, ids.sam, attemptId, "manual");
    const { review } = await getAttemptReview(c.sam, ids.sam, attemptId);
    expect(review!.summary).toMatchObject({ score: 1, maxScore: 2, correct: 1, wrong: 1, skipped: 0 });
    expect(review!.items.map((i) => i.format)).toEqual(["mcq", "mcq", "written"]);
    await expect(startOrResumeAttempt(c.sam, ids.sam, slug)).rejects.toMatchObject({ status: 409 });
  });

  it("closing hands in answered work and clears empty work", async () => {
    const nia = await startOrResumeAttempt(c.nia, ids.nia, slug);
    await pick("nia", nia.attemptId, mcqs[1].id, mcqs[1].wrong);
    await startOrResumeAttempt(c.tom, ids.tom, slug);
    expect(await setAssignmentState(c.teacher, admin, assignmentId, "closed")).toBe(true);

    const report = (await loadAssignmentReport(c.teacher, admin, assignmentId))!;
    const by = new Map(report.students.map((s) => [s.userId, s]));
    expect(by.get(ids.sam)).toMatchObject({ status: "handed-in", score: 1, maxScore: 2 });
    expect(by.get(ids.nia)).toMatchObject({ status: "handed-in", score: 0 });
    expect(by.get(ids.tom)).toMatchObject({ status: "not-started" });
    expect(report).toMatchObject({ questions: 3, written: 1, state: "closed" });
    expect(report.missed[0]).toMatchObject({ questionId: mcqs[1].id, wrong: 2, of: 2 });
    expect(await listSetWork(c.teacher, batchId)).toEqual([
      expect.objectContaining({ id: assignmentId, handedIn: 2, students: 3, state: "closed", homework: true }),
    ]);
    expect(await loadAssignmentReport(c.sam, admin, assignmentId).then((r) => r?.students.length ?? 0)).toBeLessThan(2);
  });

  it("deleting keeps what a student did, and removes homework nobody opened", async () => {
    expect(await deleteSetWork(c.sam, admin, assignmentId)).toBe(false);
    expect(await deleteSetWork(c.teacher, admin, assignmentId)).toBe(true);
    expect((await admin.from("mock_tests").select("id").eq("id", mockId)).data).toHaveLength(1);

    const res = await createHomework(c.teacher, admin, { orgId, userId: ids.teacher }, input("open", [mcqs[0].id], "Unopened"));
    if (!res.ok) throw new Error(res.error);
    const mid = (await admin.from("mock_assignments").select("mock_id").eq("id", res.assignmentIds[0]).single()).data!.mock_id;
    await deleteSetWork(c.teacher, admin, res.assignmentIds[0]);
    expect((await admin.from("mock_tests").select("id").eq("id", mid)).data).toHaveLength(0);
  });
});
