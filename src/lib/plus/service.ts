import "server-only";
/** V+ as its pages and route use it: query.ts with the exam's ideas cached for a day, and ideas' names. */
import { unstable_cache } from "next/cache";
import { getIdeaNote } from "@/lib/basics/checkService";
import { conceptLabel } from "@/lib/basics/check";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { loadBelief, loadCatalog, type IdeaRow, type Member } from "./query";

export const catalogCached = unstable_cache((examId: string) => loadCatalog(createSupabaseAdminClient(), examId), ["v-plus-catalog"], { revalidate: 86_400 });

export async function getBelief(m: Member, now: Date): Promise<IdeaRow[]> {
  return loadBelief(createSupabaseAdminClient(), m, await catalogCached(m.examId), now);
}

/** An idea's name as its notes card has it, for the ideas no quick question names. */
export async function nameOf(idea: Pick<IdeaRow, "idea" | "name">): Promise<string> {
  return idea.name ?? (await getIdeaNote(idea.idea))?.name ?? conceptLabel(idea.idea, null);
}
