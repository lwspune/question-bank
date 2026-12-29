/**
 * Reads and writes for mock assignments (migration 0115). The DECISIONS live
 * in the pure core.ts; this module moves rows.
 *
 * STAFF PATHS TAKE THE CALLER'S RLS CLIENT, so batches_select_scoped and the
 * 0115 policies are the boundary — a teacher of another branch is refused by
 * the database, not by an `if` here. The STUDENT path is service-role like
 * `listMyBatches`: a student's own enrollment lets them read the assignment
 * row, but `batches` needs an org id to read and a student has none, so the
 * batch NAME can only be hydrated here. It is scoped to one user id that the
 * caller takes from the session.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import {
  studentAssignmentViews,
  type AssignmentFields,
  type AttemptLite,
  type StudentAssignmentRow,
  type StudentAssignmentView,
} from "./core";

export type CreateResult = { kind: "ok"; id: string } | { kind: "error"; message: string };

export async function createAssignment(
  client: SupabaseClient,
  input: { batchId: string; assignedBy: string; fields: AssignmentFields }
): Promise<CreateResult> {
  const { data, error } = await client
    .from("mock_assignments")
    .insert({
      batch_id: input.batchId,
      mock_id: input.fields.mockId,
      due_at: input.fields.dueAt,
      note: input.fields.note,
      assigned_by: input.assignedBy,
    })
    .select("id")
    .single();
  if (error) {
    // 23505 = the (batch, mock) UNIQUE: the paper is already assigned here.
    if (error.code === "23505") return { kind: "error", message: "That paper is already assigned to this batch." };
    // 42501 = RLS: not this caller's batch. Say so without naming the batch.
    if (error.code === "42501") return { kind: "error", message: "You cannot assign papers to this batch." };
    return { kind: "error", message: error.message };
  }
  return { kind: "ok", id: data.id as string };
}

/**
 * The student's own assignments across every batch they are enrolled in,
 * with whether they have sat each paper. Service-role, scoped to `userId`.
 */
export async function listMyAssignments(userId: string, now: Date = new Date()): Promise<StudentAssignmentView[]> {
  const admin = createSupabaseAdminClient();
  const { data: enr, error: eErr } = await admin
    .from("batch_enrollments")
    .select("batch_id")
    .eq("user_id", userId);
  if (eErr) throw new Error(`listMyAssignments enrollments: ${eErr.message}`);
  const batchIds = (enr ?? []).map((r) => r.batch_id as string);
  if (batchIds.length === 0) return [];

  const { data, error } = await admin
    .from("mock_assignments")
    .select("id, batch_id, mock_id, due_at, note, state, batch:batches(name), mock:mock_tests(slug, title, status, total_questions)")
    .in("batch_id", batchIds.slice(0, 200))
    .neq("state", "draft")
    .order("due_at", { ascending: true });
  if (error) throw new Error(`listMyAssignments: ${error.message}`);

  const rows: StudentAssignmentRow[] = [];
  for (const r of (data ?? []) as Record<string, unknown>[]) {
    const mock = (Array.isArray(r.mock) ? r.mock[0] : r.mock) as {
      slug?: string;
      title?: string;
      status?: string;
      total_questions?: number;
    } | null;
    const homework = mock?.status === "homework";
    // An unpublished mock cannot be sat; do not ask for it.
    if (!mock || (mock.status !== "published" && !homework)) continue;
    const batch = (Array.isArray(r.batch) ? r.batch[0] : r.batch) as { name?: string } | null;
    rows.push({
      id: r.id as string,
      mockId: r.mock_id as string,
      mockSlug: mock.slug ?? "",
      mockTitle: mock.title ?? "",
      batchName: batch?.name ?? "your batch",
      dueAt: r.due_at as string,
      note: (r.note as string | null) ?? null,
      homework,
      closed: r.state === "closed",
      questions: mock.total_questions ?? 0,
    });
  }
  if (rows.length === 0) return [];

  const { data: att, error: aErr } = await admin
    .from("mock_attempts")
    .select("id, mock_id, submitted_at, score, max_score")
    .eq("user_id", userId)
    .in("mock_id", [...new Set(rows.map((r) => r.mockId))].slice(0, 200));
  if (aErr) throw new Error(`listMyAssignments attempts: ${aErr.message}`);
  const own: AttemptLite[] = (
    (att ?? []) as { id: string; mock_id: string; submitted_at: string | null; score: number | null; max_score: number | null }[]
  ).map((a) => ({
    userId,
    mockId: a.mock_id,
    submittedAt: a.submitted_at,
    attemptId: a.id,
    score: a.score === null ? null : Number(a.score),
    maxScore: a.max_score === null ? null : Number(a.max_score),
  }));

  return studentAssignmentViews(rows, own, now);
}
