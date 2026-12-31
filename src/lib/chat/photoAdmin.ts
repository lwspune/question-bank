/**
 * public.v_photos and the v-photos bucket (migration 0364), through the
 * service role: the table has no policy, so nothing else reaches it. Server
 * only. Pure rules live in ./photo.ts.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { readAllPages } from "@/lib/supabase/readAllPages";
import { PHOTO_BUCKET, parsePhotoRead, photoReadCostUsd, type PhotoRead } from "./photo";

export type OwnPhoto = {
  id: string;
  read: PhotoRead;
  matchedQuestionId: string | null;
  rejectedQuestionId: string | null;
};

export async function insertPhoto(
  admin: SupabaseClient,
  row: { id: string; userId: string; storagePath: string | null; read: PhotoRead; tokensIn: number; tokensOut: number }
): Promise<void> {
  const { error } = await admin.from("v_photos").insert({
    id: row.id,
    user_id: row.userId,
    storage_path: row.storagePath,
    photo_deleted_at: row.storagePath === null ? new Date().toISOString() : null,
    read: row.read,
    tokens_in: row.tokensIn,
    tokens_out: row.tokensOut,
  });
  if (error) throw new Error(error.message);
}

/** The student's own photo by id; null for another student's, a bad id or a failed read. */
export async function loadOwnPhoto(admin: SupabaseClient, id: string, userId: string): Promise<OwnPhoto | null> {
  const { data, error } = await admin
    .from("v_photos")
    .select("id, read, matched_question_id, rejected_question_id")
    .eq("id", id)
    .eq("user_id", userId)
    .maybeSingle();
  if (error) {
    console.error("V: photo read failed", error.message);
    return null;
  }
  if (!data) return null;
  const read = parsePhotoRead(JSON.stringify(data.read));
  if (!read) return null;
  return {
    id: data.id as string,
    read,
    matchedQuestionId: (data.matched_question_id as string | null) ?? null,
    rejectedQuestionId: (data.rejected_question_id as string | null) ?? null,
  };
}

/** What the answer did with the photo. Best effort: logged, never thrown, so the answer still goes out. */
export async function recordPhotoOutcome(
  admin: SupabaseClient,
  id: string,
  outcome: { interactionId: string | null; matchedQuestionId?: string | null; rejectedQuestionId?: string | null; similarQuestionId?: string | null }
): Promise<void> {
  const patch: Record<string, string | null> = {};
  if (outcome.interactionId) patch.interaction_id = outcome.interactionId;
  if (outcome.matchedQuestionId) patch.matched_question_id = outcome.matchedQuestionId;
  if (outcome.rejectedQuestionId) patch.rejected_question_id = outcome.rejectedQuestionId;
  if (outcome.similarQuestionId) patch.similar_question_id = outcome.similarQuestionId;
  if (Object.keys(patch).length === 0) return;
  const { error } = await admin.from("v_photos").update(patch).eq("id", id);
  if (error) console.error("V: photo outcome save failed", error.message);
}

export async function uploadPhotoFile(admin: SupabaseClient, path: string, bytes: Uint8Array, contentType: string): Promise<void> {
  const { error } = await admin.storage.from(PHOTO_BUCKET).upload(path, bytes, { contentType, upsert: false });
  if (error) throw new Error(error.message);
}

export async function removePhotoFiles(admin: SupabaseClient, paths: string[]): Promise<void> {
  if (paths.length === 0) return;
  const { error } = await admin.storage.from(PHOTO_BUCKET).remove(paths);
  if (error) throw new Error(error.message);
}

const PURGE_PAGE = 100;

/** V's photos of a question, and V+'s of a student's working (0403): one bucket, one promise. */
const PHOTO_TABLES = ["v_photos", "v_plus_turns"] as const;

export async function purgeOldPhotos(admin: SupabaseClient, cutoff: Date, opts: { apply: boolean; limit?: number }): Promise<{ due: number; deleted: number }> {
  const all = { due: 0, deleted: 0 };
  for (const table of PHOTO_TABLES) {
    const r = await purgeTable(admin, table, cutoff, { apply: opts.apply, limit: (opts.limit ?? Infinity) - all.deleted });
    all.due += r.due;
    all.deleted += r.deleted;
  }
  return all;
}

/**
 * Photos sent before `cutoff` that are still on file: delete each file, then
 * mark its row (photo_deleted_at, storage_path null), a page at a time. The
 * file goes first, so a failure part-way leaves a row that still names its
 * file and the next run tries again. `apply: false` only counts.
 */
async function purgeTable(admin: SupabaseClient, table: (typeof PHOTO_TABLES)[number], cutoff: Date, opts: { apply: boolean; limit: number }): Promise<{ due: number; deleted: number }> {
  const { count, error: countError } = await admin
    .from(table)
    .select("id", { count: "exact", head: true })
    .not("storage_path", "is", null)
    .lt("created_at", cutoff.toISOString());
  if (countError) throw new Error(countError.message);
  const due = count ?? 0;
  if (!opts.apply) return { due, deleted: 0 };
  let deleted = 0;
  while (deleted < opts.limit) {
    const { data, error } = await admin
      .from(table)
      .select("id, storage_path")
      .not("storage_path", "is", null)
      .lt("created_at", cutoff.toISOString())
      .order("created_at")
      .limit(Math.min(PURGE_PAGE, opts.limit - deleted));
    if (error) throw new Error(error.message);
    const rows = (data ?? []) as { id: string; storage_path: string }[];
    if (rows.length === 0) break;
    await removePhotoFiles(admin, rows.map((r) => r.storage_path));
    const { error: updateError } = await admin
      .from(table)
      .update({ storage_path: null, photo_deleted_at: new Date().toISOString() })
      .in("id", rows.map((r) => r.id));
    if (updateError) throw new Error(updateError.message);
    deleted += rows.length;
  }
  return { due, deleted };
}

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

/**
 * /dashboard/chat's photo line: photos sent in the last 7 days, how many were
 * read into a question, and what the reads cost. Paged, so no row cap can
 * shorten it. Null when it cannot be read.
 */
export async function readPhotoWeek(admin: SupabaseClient, now: Date = new Date()): Promise<{ photos: number; read: number; costUsd: number } | null> {
  const since = new Date(now.getTime() - WEEK_MS).toISOString();
  type Row = { read: { questions?: unknown[] } | null; tokens_in: number; tokens_out: number };
  let rows: Row[];
  try {
    rows = await readAllPages<Row>((from, to) =>
      admin
        .from("v_photos")
        .select("id, read, tokens_in, tokens_out")
        .gte("created_at", since)
        .order("id")
        .range(from, to)
    );
  } catch (e) {
    console.error("V: photo stats read failed", e instanceof Error ? e.message : e);
    return null;
  }
  let photos = 0;
  let read = 0;
  let costUsd = 0;
  for (const r of rows) {
    photos += 1;
    if (Array.isArray(r.read?.questions) && r.read.questions.length > 0) read += 1;
    costUsd += photoReadCostUsd(r.tokens_in, r.tokens_out);
  }
  return { photos, read, costUsd };
}
