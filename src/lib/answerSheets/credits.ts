/**
 * Answer-sheet checks (migration 0317): grant one for a payment, end one on a
 * full refund, and read what a student has to pay with. Service role:
 * `answer_check_credits` has no write policies.
 *
 * Idempotent the way the pass and ebook grants are: `payment_id` is unique, so
 * the browser's verify, the webhook, the return check and the payment check
 * racing on one payment cannot make two checks.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { checkStateFromRows, type CheckRow, type CheckState } from "./checkState";

export type GrantAnswerCheckInput = { userId: string; paymentId: string; amountPaise: number };
export type GrantAnswerCheckResult = { kind: "ok" } | { kind: "already_granted" } | { kind: "error"; message: string };

export async function grantAnswerCheck(input: GrantAnswerCheckInput): Promise<GrantAnswerCheckResult> {
  try {
    const { error } = await createSupabaseAdminClient().from("answer_check_credits").insert({
      user_id: input.userId,
      kind: "paid",
      payment_id: input.paymentId,
      amount_paise: input.amountPaise,
    });
    if (error) {
      if (error.code === "23505") return { kind: "already_granted" };
      return { kind: "error", message: error.message };
    }
    return { kind: "ok" };
  } catch (err) {
    return { kind: "error", message: err instanceof Error ? err.message : String(err) };
  }
}

export type RevokeAnswerCheckResult = { kind: "ok"; revoked: number } | { kind: "error"; message: string };

/**
 * Ends the check bought with `paymentId`. The row stays, marked revoked, so a
 * replayed order.paid answers "already_granted" instead of giving it back. A
 * sheet it already paid for keeps its place in the queue: the refund was the
 * owner's call. Idempotent.
 */
export async function revokeAnswerCheck(paymentId: string): Promise<RevokeAnswerCheckResult> {
  try {
    const { data, error } = await createSupabaseAdminClient()
      .from("answer_check_credits")
      .update({ status: "revoked", revoked_at: new Date().toISOString() })
      .eq("payment_id", paymentId)
      .eq("status", "active")
      .select("id");
    if (error) return { kind: "error", message: error.message };
    return { kind: "ok", revoked: data?.length ?? 0 };
  } catch (err) {
    return { kind: "error", message: err instanceof Error ? err.message : String(err) };
  }
}

/** What this student can send a sheet with. A student has a handful of rows at most. */
export async function readCheckState(admin: SupabaseClient, userId: string): Promise<CheckState> {
  const { data, error } = await admin
    .from("answer_check_credits")
    .select("kind, status, submission:answer_submissions(status)")
    .eq("user_id", userId)
    .order("created_at")
    .limit(500);
  if (error) throw new Error(`answer checks: ${error.message}`);
  const rows: CheckRow[] = (data ?? []).map((r) => {
    const sub = (r as { submission: { status: CheckRow["submissionStatus"] } | { status: CheckRow["submissionStatus"] }[] | null })
      .submission;
    const one = Array.isArray(sub) ? sub[0] : sub;
    return {
      kind: r.kind as CheckRow["kind"],
      status: r.status as CheckRow["status"],
      submissionStatus: one?.status ?? null,
    };
  });
  return checkStateFromRows(rows);
}
