/**
 * Server half of "how others scored" (migration 0302). Server-only: the
 * function is granted to the service role alone.
 *
 * markChecked stamps the student's row as their latest check. A re-check of
 * answers already stored writes no new row (score_checks keeps one row per
 * answer set), so without the stamp the comparison would count an older set.
 * It also gives an ownerless row (checked signed out first) to this account,
 * never one that belongs to someone else.
 */
import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { parseStanding, type Standing } from "./standing";

export async function markChecked(
  admin: SupabaseClient,
  row: { calculator: string; sitting: string; sheetHash: string },
  userId: string,
): Promise<void> {
  const { error } = await admin
    .from("score_checks")
    .update({ user_id: userId, last_checked_at: new Date().toISOString() })
    .eq("calculator", row.calculator)
    .eq("sitting", row.sitting)
    .eq("sheet_hash", row.sheetHash)
    .or(`user_id.is.null,user_id.eq.${userId}`);
  if (error) console.error(`[score] last_checked_at stamp failed: ${error.message}`);
}

/** Null when the read fails: the page then shows no comparison rather than a wrong one. */
export async function readStanding(
  admin: SupabaseClient,
  calculator: string,
  sitting: string,
  total: number,
): Promise<Standing | null> {
  const { data, error } = await admin.rpc("score_check_standing", {
    p_calculator: calculator,
    p_sitting: sitting,
    p_total: total,
  });
  if (error) {
    console.error(`[score] standing read failed: ${error.message}`);
    return null;
  }
  const s = parseStanding(data);
  if (!s) console.error("[score] standing came back in a shape the page cannot read");
  return s;
}
