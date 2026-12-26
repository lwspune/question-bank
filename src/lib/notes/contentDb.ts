/**
 * Reads a notes chapter's text from `notes_chapters` (migration 0376, ARCHITECTURE_SPEC.md 1.4),
 * in the same shape as a content file, so the one reader (contentFiles.ts) parses either.
 *
 * The anon client, with no cookies: every chapter is public, and a cookie read would make the
 * notes pages dynamic. Its client is made on first use, so a script or test that never reads the
 * database needs no settings.
 */
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { ReadText } from "./contentFiles";

const FILE = /^([a-z0-9]+(?:-[a-z0-9]+)*)\/([a-z0-9]+(?:-[a-z0-9]+)*)\.json$/;

/** `getClient` is called only when a read reaches the database. Throws on a failed read; null for no row. */
export function createNotesDbReadText(getClient: () => SupabaseClient): ReadText {
  return async (fileName) => {
    const m = FILE.exec(fileName);
    if (!m) throw new Error(`notes database: "${fileName}" is not a chapter file name (<subject>/<chapter>.json)`);
    const { data, error } = await getClient()
      .from("notes_chapters")
      .select("content")
      .eq("subject_route", m[1])
      .eq("chapter_slug", m[2])
      .maybeSingle();
    if (error) throw new Error(`notes database ${fileName}: ${error.message}`);
    // `content` is `json`: PostgREST hands back the stored text, parsed here once; re-serialized it
    // is the published text (publishRowsFromFiles only publishes text in that form).
    return data ? JSON.stringify(data.content) : null;
  };
}

let client: SupabaseClient | null = null;

/** The project's anon client for notes reads, made once, on first use. */
export function notesAnonClient(): SupabaseClient {
  if (!client) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) throw new Error("notes database: NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY are not set");
    client = createClient(url, key, { auth: { persistSession: false } });
  }
  return client;
}

/** The live site's reader: the project's anon client, made once. */
export const readNotesTextFromDb: ReadText = createNotesDbReadText(notesAnonClient);
