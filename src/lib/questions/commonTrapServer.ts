import type { SupabaseClient } from "@supabase/supabase-js";
import { topWrongPick } from "@/lib/questionPages/extras";

/** A row of question_wrong_picks: wrong options only (the RPC joins on NOT is_correct). */
export type WrongPickRow = { question_id: string; label: string; picks: number };

/** Each question's common trap option, where it has one. */
export function trapsByQuestion(rows: readonly WrongPickRow[]): Map<string, string> {
  const byQ = new Map<string, { label: string; n: number }[]>();
  for (const r of rows) {
    const list = byQ.get(r.question_id) ?? [];
    list.push({ label: r.label, n: r.picks });
    byQ.set(r.question_id, list);
  }
  const out = new Map<string, string>();
  for (const [q, picks] of byQ) {
    const label = topWrongPick(picks, []);
    if (label) out.set(q, label);
  }
  return out;
}


/** ids per call: the list rides in the request, so it is chunked well under URL limits. */
const CHUNK = 200;

/**
 * The common trap option of each question, counted without `excludeUserId`
 * (question_wrong_picks, migration 0309). SERVICE ROLE: the function returns
 * counts only and is granted to service_role alone. Throws on a failed read;
 * every caller catches and shows no line.
 */
export async function readTraps(
  admin: SupabaseClient,
  questionIds: readonly string[],
  excludeUserId: string
): Promise<Map<string, string>> {
  const ids = [...new Set(questionIds)];
  const rows: WrongPickRow[] = [];
  for (let i = 0; i < ids.length; i += CHUNK) {
    const { data, error } = await admin.rpc("question_wrong_picks", {
      p_question_ids: ids.slice(i, i + CHUNK),
      p_exclude_user: excludeUserId,
    });
    if (error) throw new Error(`question_wrong_picks: ${error.message}`);
    rows.push(...((data ?? []) as WrongPickRow[]));
  }
  return trapsByQuestion(rows);
}
