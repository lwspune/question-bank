/**
 * Score report purchases (migration 0325): grant one for a payment, end one on
 * a full refund, read a student's, and record the report made. Service role:
 * `score_report_purchases` has no write policies.
 *
 * Idempotent the way the pass, ebook and answer-check grants are: `payment_id`
 * is unique, so the browser's verify, the webhook and the payment check racing
 * on one payment cannot make two rows. A second ACTIVE report for the same
 * sitting is refused by the database too (one_active index): reported as
 * already granted, so a double payment is a refund case, never a second row.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import type { ScoreReportGrant } from "./reportOrder";

export type GrantScoreReportResult = { kind: "ok" } | { kind: "already_granted" } | { kind: "error"; message: string };

export async function grantScoreReport(input: { userId: string; paymentId: string } & ScoreReportGrant): Promise<GrantScoreReportResult> {
  try {
    const { error } = await createSupabaseAdminClient().from("score_report_purchases").insert({
      user_id: input.userId,
      calculator: input.calculator,
      sitting: input.sitting,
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

export type RevokeScoreReportResult = { kind: "ok"; revoked: number } | { kind: "error"; message: string };

/** Ends the report bought with `paymentId` (a full refund). The row stays, marked revoked. Idempotent. */
export async function revokeScoreReport(paymentId: string): Promise<RevokeScoreReportResult> {
  try {
    const { data, error } = await createSupabaseAdminClient()
      .from("score_report_purchases")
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

export type ReportPurchase = { id: string; answers: Record<string, string> | null; reportMadeAt: string | null };

/** The student's active report for this sitting, if bought. */
export async function readReportPurchase(
  admin: SupabaseClient,
  userId: string,
  calculator: string,
  sitting: string,
): Promise<ReportPurchase | null> {
  const { data, error } = await admin
    .from("score_report_purchases")
    .select("id, answers, report_made_at")
    .eq("user_id", userId)
    .eq("calculator", calculator)
    .eq("sitting", sitting)
    .eq("status", "active")
    .maybeSingle();
  if (error) throw new Error(`score report purchase: ${error.message}`);
  return data ? { id: data.id as string, answers: (data.answers as Record<string, string> | null) ?? null, reportMadeAt: (data.report_made_at as string | null) ?? null } : null;
}

export async function recordReportMade(admin: SupabaseClient, id: string, answers: Record<string, string>, emailed: boolean) {
  const now = new Date().toISOString();
  const { error } = await admin
    .from("score_report_purchases")
    .update({ answers, report_made_at: now, ...(emailed ? { report_emailed_at: now } : {}) })
    .eq("id", id);
  if (error) console.error(`[score-report] record failed: ${error.message}`);
}
