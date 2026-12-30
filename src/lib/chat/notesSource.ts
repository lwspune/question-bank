/**
 * One notes chapter's subtopics, for V (Ask V on a notes item, explain_concept, chapter parts).
 * Reads through src/lib/notes/chapterSource.ts, like the notes pages: the chapter's data file in
 * production, its `.ts` source elsewhere (CLOUDFLARE_MOVE_SPEC.md Phase 2, step 2). Until then V
 * had its own map of 784 `import()`s (lib/chat/notesData.generated.ts, now the keys alone).
 */
import type { SubtopicNote } from "@/app/notes/_types";
import { loadChapterContent } from "@/lib/notes/chapterSource";
import type { NotesLang } from "@/lib/notes/translation";
import { notesTranslation } from "@/lib/notes/translationIndex";
import { NOTES_DATA_KEYS } from "./notesData.generated";

const KEYS = new Set(NOTES_DATA_KEYS);

/** A chapter's subtopics by slug, for a "<subjectRoute>/<chapterSlug>" key. Null for an unknown key, and for a language the chapter is not written in. */
export async function loadNotesForKey(key: string, lang: NotesLang = "en"): Promise<Record<string, SubtopicNote> | null> {
  if (!KEYS.has(key)) return null;
  const [subjectRoute, chapterSlug] = key.split("/");
  if (lang !== "en" && !notesTranslation(subjectRoute, chapterSlug, lang)) return null;
  return (await loadChapterContent(subjectRoute, chapterSlug, lang)).notes;
}
