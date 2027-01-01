import "server-only";
/** V+ (0407): has a member used today's messages, in lessons and in the chat together? Read by V's route, so it imports nothing of the lessons. */
import type { SupabaseClient } from "@supabase/supabase-js";
import { istDayKey, istDayStartIso } from "@/lib/email/dueNudge";
import { MESSAGES_A_DAY, turnCostUsd } from "./tutor";

/** `today`: this student's messages. `monthUsd`: what everyone's lesson replies cost this calendar month. */
export async function loadUsage(admin: SupabaseClient, userId: string, now: Date): Promise<{ today: number; monthUsd: number }> {
  const month = istDayStartIso(new Date(`${istDayKey(now).slice(0, 7)}-01T00:00:00+05:30`));
  const { data, error } = await admin.rpc("get_v_plus_usage", { p_user: userId, p_day: istDayStartIso(now), p_month: month });
  if (error) throw new Error(`v+ usage: ${error.message}`);
  const u = data as { today: number; /** Absent before 0407. */ chat?: number; tokensIn: number; tokensOut: number };
  return { today: u.today + (u.chat ?? 0), monthUsd: turnCostUsd(u.tokensIn, u.tokensOut) };
}

/** When it cannot be read they may write: V's hourly count still stands behind it. */
export async function dayIsFull(admin: SupabaseClient, userId: string, now: Date): Promise<{ full: boolean; /** Seconds to midnight, India time. */ retryAfter: number }> {
  const retryAfter = Math.ceil((Date.parse(istDayStartIso(now)) + 86_400_000 - now.getTime()) / 1000);
  try {
    return { full: (await loadUsage(admin, userId, now)).today >= MESSAGES_A_DAY, retryAfter };
  } catch (e) {
    console.error("v+ day", e instanceof Error ? e.message : e);
    return { full: false, retryAfter };
  }
}
