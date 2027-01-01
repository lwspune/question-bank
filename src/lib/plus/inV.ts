import { unstable_cache } from "next/cache";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

/**
 * Whose V is V+ (v_plus_members.in_v, 0406). Everyone's ids in one read a
 * minute, not one read a student: /api/me/header asks on every signed-in page
 * load, and nearly all of them are not members. A failed read throws inside the
 * cache so it is never remembered.
 */
const ids = unstable_cache(
  async (): Promise<string[]> => {
    const { data, error } = await createSupabaseAdminClient().from("v_plus_members").select("user_id").eq("active", true).eq("in_v", true).limit(1000);
    if (error) throw new Error(error.message);
    return data.map((r) => r.user_id as string);
  },
  ["v-plus-in-v"],
  { revalidate: 60 }
);

/** False when it cannot be read: they see plain V. */
export async function readPlusInV(userId: string): Promise<boolean> {
  try {
    return (await ids()).includes(userId);
  } catch (err) {
    console.error("v+ in V unreadable", err instanceof Error ? err.message : err);
    return false;
  }
}
