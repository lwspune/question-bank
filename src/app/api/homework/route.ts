/**
 * POST /api/homework: a teacher makes homework, opens or closes it, moves its
 * due date, or deletes it (migration 0395).
 *
 * requireEditor proves org staff; WHICH batches is decided by the database
 * through the caller's own client (lib/homework/service).
 */
import { NextResponse, type NextRequest } from "next/server";
import { requireEditor, HttpError } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isUuid, parseDueAt, parseHomeworkInput, type HomeworkState } from "@/lib/homework/core";
import { createHomework, deleteSetWork, setAssignmentDue, setAssignmentState } from "@/lib/homework/service";

/** Closing hands in each open attempt, one at a time. */
export const maxDuration = 60;

const STATES: readonly HomeworkState[] = ["draft", "open", "closed"];
const bad = (error: string, status = 400) => NextResponse.json({ error }, { status });

export async function POST(request: NextRequest) {
  try {
    const member = await requireEditor();
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    if (!body || typeof body !== "object") return bad("Invalid JSON body");
    const rls = createSupabaseServerClient();
    const admin = createSupabaseAdminClient();

    if (body.action === "create") {
      const parsed = parseHomeworkInput(body, new Date());
      if (!parsed.ok) return bad(parsed.error);
      const res = await createHomework(rls, admin, { orgId: member.orgId, userId: member.user.id }, parsed.value);
      return res.ok ? NextResponse.json({ ok: true, assignmentIds: res.assignmentIds }) : bad(res.error);
    }

    if (!isUuid(body.assignmentId)) return bad("assignmentId is required");
    let found: boolean;
    if (body.action === "state") {
      if (!STATES.includes(body.state as HomeworkState)) return bad("Pick draft, open or closed.");
      found = await setAssignmentState(rls, admin, body.assignmentId, body.state as HomeworkState);
    } else if (body.action === "due") {
      const due = parseDueAt(body.dueAt, new Date());
      if (!due.ok) return bad(due.error);
      found = await setAssignmentDue(rls, body.assignmentId, due.value);
    } else if (body.action === "delete") {
      found = await deleteSetWork(rls, admin, body.assignmentId);
    } else {
      return bad("Unknown action");
    }
    return found ? NextResponse.json({ ok: true }) : bad("Homework not found.", 404);
  } catch (e) {
    if (e instanceof HttpError) return bad(e.message, e.status);
    console.error("homework error", e);
    return bad("Could not save. Please try again.", 500);
  }
}
