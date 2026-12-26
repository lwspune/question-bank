/**
 * V comes back (lib/chat/comeBack.ts, migration 0385): today's offer for the
 * signed-in student, read through their OWN login (v_my_comeback_facts reads
 * auth.uid() alone) and decided by the pure rules. Carried by the pulse.
 * Throws on a failed read; the pulse turns that into no offer.
 */
import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { parseComeBackFacts, pickComeBack, type ComeBack } from "./comeBack";

export async function readComeBack(db: SupabaseClient, now: Date): Promise<ComeBack | null> {
  const { data, error } = await db.rpc("v_my_comeback_facts");
  if (error) throw new Error(error.message);
  const facts = parseComeBackFacts(data);
  if (!facts) throw new Error("v_my_comeback_facts returned an unexpected shape");
  return pickComeBack({ ...facts, now });
}
