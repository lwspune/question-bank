import "server-only";
/** V+ as its pages and route use it: query.ts with the exam's ideas cached for a day. Notes are read in names.ts, so the route does not carry them. */
import { unstable_cache } from "next/cache";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { loadBelief, loadCatalog, type IdeaRow, type Member } from "./query";

export const catalogCached = unstable_cache((examId: string) => loadCatalog(createSupabaseAdminClient(), examId), ["v-plus-catalog"], { revalidate: 86_400 });

export async function getBelief(m: Member, now: Date): Promise<IdeaRow[]> {
  return loadBelief(createSupabaseAdminClient(), m, await catalogCached(m.examId), now);
}
