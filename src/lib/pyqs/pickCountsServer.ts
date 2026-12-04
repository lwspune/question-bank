/**
 * How many students chose each exam, per stage (get_exam_pick_counts,
 * migration 0312), for the exam picker on /questions (lib/pyqs/examPicker).
 *
 * Counts only, no student: read with the service role (the function is
 * granted to it alone) once a day through `unstable_cache`, the pattern of
 * lib/me/startNextServer. A failed read returns [], and the picker falls back
 * to the registry's order.
 */
import "server-only";
import { unstable_cache } from "next/cache";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import type { PickCount } from "@/lib/pyqs/examPicker";

async function readPickCounts(): Promise<PickCount[]> {
  const { data, error } = await createSupabaseAdminClient().rpc("get_exam_pick_counts");
  if (error) throw new Error(`exam pick counts: ${error.message}`);
  return (data ?? []).map((r: { exam_slug: string; stage: string | null; students: number }) => ({
    examSlug: r.exam_slug,
    stage: r.stage,
    students: Number(r.students),
  }));
}

export async function loadPickCounts(): Promise<PickCount[]> {
  try {
    return await unstable_cache(readPickCounts, ["exam-pick-counts"], { revalidate: 86_400 })();
  } catch (e) {
    console.error("exam pick counts failed", e instanceof Error ? e.message : e);
    return [];
  }
}
