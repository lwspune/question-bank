/**
 * Reads a notes chapter's text from `notes_chapters` (migration 0376, ARCHITECTURE_SPEC.md 1.4),
 * or a chapter in a second language from `notes_chapter_translations` (0397),
 * in the same shape as a content file, so the one reader (contentFiles.ts) parses either.
 *
 * The anon client, with no cookies: every chapter is public, and a cookie read would make the
 * notes pages dynamic. Its client is made on first use, so a script or test that never reads the
 * database needs no settings.
 */
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { parseContentFileName, type ReadText } from "./contentFiles";

/** `getClient` is called only when a read reaches the database. Throws on a failed read; null for no row. */
export function createNotesDbReadText(getClient: () => SupabaseClient): ReadText {
  return async (fileName) => {
    const f = parseContentFileName(fileName);
    if (!f) throw new Error(`notes database: "${fileName}" is not a chapter file name (<subject>/<chapter>.json)`);
    const table = getClient().from(f.lang === "en" ? "notes_chapters" : "notes_chapter_translations");
    const row = table.select("content").eq("subject_route", f.subjectRoute).eq("chapter_slug", f.chapterSlug);
    const { data, error } = await (f.lang === "en" ? row : row.eq("lang", f.lang)).maybeSingle();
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
