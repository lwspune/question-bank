/** The live lessons behind a list of ideas, and the misses behind /dashboard/basics-gaps. Service role. */
import type { SupabaseClient } from "@supabase/supabase-js";
import { readAllPages } from "@/lib/supabase/readAllPages";
import { readInChunks } from "@/lib/supabase/readInChunks";
import type { Database } from "@/types/db";
import type { Miss } from "./gaps";
import { ideaLesson, lessonKey, type LiveLesson } from "./teach";

/** Each idea's lesson that is live now, by lessonKey, with its video's length. */
export async function loadLiveLessons(db: SupabaseClient<Database>, concepts: readonly string[]): Promise<Map<string, LiveLesson>> {
  const wanted = new Map(concepts.flatMap((c) => {
    const l = ideaLesson(c);
    return l ? [[lessonKey(l), l.concept] as const] : [];
  }));
  const rows = await readInChunks([...wanted.values()], async (slugs, from, to) =>
    db
      .from("learn_concepts")
      .select("slug, title, learn_chapters!inner(slug), learn_videos(duration_seconds)")
      .eq("status", "approved")
      .in("slug", slugs)
      .order("id")
      .range(from, to)
  );
  const out = new Map<string, LiveLesson>();
  for (const r of rows) {
    const key = `${r.learn_chapters.slug}/${r.slug}`;
    if (wanted.has(key)) out.set(key, { title: r.title, seconds: r.learn_videos?.duration_seconds ?? null });
  }
  return out;
}

/** Ideas missed in quick questions since `since`, staff left out. */
export async function loadMisses(db: SupabaseClient<Database>, since: string): Promise<Miss[]> {
  const [rows, staff] = await Promise.all([
    readAllPages<{ user_id: string | null; concept: string | null }>(async (from, to) =>
      db
        .from("step_check_answers")
        .select("user_id, concept")
        .eq("correct", false)
        .not("user_id", "is", null)
        .not("check_id", "is", null)
        .not("concept", "is", null)
        .gte("created_at", since)
        .order("id")
        .range(from, to)
    ),
    readAllPages<{ user_id: string }>(async (from, to) => db.from("org_members").select("user_id").order("user_id").range(from, to)),
  ]);
  const skip = new Set(staff.map((s) => s.user_id));
  return rows.flatMap((r) => (r.user_id && r.concept && !skip.has(r.user_id) ? [{ userId: r.user_id, concept: r.concept }] : []));
}
