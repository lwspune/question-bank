/**
 * The reads behind lib/chat/passTalk.ts. Server only. Each is best effort for
 * its caller: a failed read costs V the warmer words, never the reply.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { readFixPoints } from "@/lib/billing/fixPointsService";
import { istDayKey } from "@/lib/email/dueNudge";
import { isEntitlementActive, type Entitlement } from "@/lib/entitlements/access";
import { loadCountedRevealsToday } from "@/lib/questions/revealQuota";
import { endedPass, type PassExtras } from "./ownPass";
import { limitFacts, type LimitFacts } from "./passTalk";

/** Today's counted answers by chapter. `own` is the student's login (RLS), `anon` reads the PUBLIC questions. */
export async function loadLimitFacts(
  own: SupabaseClient,
  anon: SupabaseClient,
  userId: string,
  passLabel: string | null,
  now = new Date()
): Promise<LimitFacts> {
  const ids = await loadCountedRevealsToday(own, userId, istDayKey(now));
  // A free account's day is its limit plus a few; 200 keeps the ids inside one request line.
  const { data, error } = await anon.from("questions").select("id, chapters(name)").in("id", ids.slice(0, 200));
  if (error) throw new Error(`V limit facts: ${error.message}`);
  type Row = { id: string; chapters: { name: string } | { name: string }[] | null };
  const name = new Map(((data ?? []) as Row[]).map((r) => [r.id, (Array.isArray(r.chapters) ? r.chapters[0] : r.chapters)?.name ?? null]));
  return limitFacts(ids.map((id) => name.get(id) ?? null), passLabel);
}

/** What THEIR PASS adds for a student with no pass: their Vault Points discount, and their answers on an ended pass. */
export async function loadPassExtras(
  admin: SupabaseClient,
  userId: string,
  rows: readonly Entitlement[],
  now = new Date()
): Promise<PassExtras | null> {
  if (rows.some((r) => isEntitlementActive(r, now.getTime()))) return null;
  const ended = endedPass(rows, now.getTime());
  const [points, answers] = await Promise.all([
    readFixPoints(admin, userId, now),
    ended
      ? admin
          .from("daily_reveals")
          .select("question_id", { count: "exact", head: true })
          .eq("user_id", userId)
          .gte("created_at", ended.grantedAt)
          .lte("created_at", ended.expiresAt!)
      : null,
  ]);
  if (answers?.error) throw new Error(`V ended-pass answers: ${answers.error.message}`);
  return { discountPct: points.pct, answersOnEnded: answers?.count ?? 0 };
}
