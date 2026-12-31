/**
 * Reads the notes practice question a student tapped Ask V on (lib/chat/notesItem.ts)
 * from its chapter alone (lib/chat/notesSource.ts): never the whole notes registry. Null when the page is not a
 * notes subtopic page, the chapter is unknown, or the item is not on it.
 */
import { loadNotesForKey } from "./notesSource";
import { asksAboutPage, notesItemBrief, notesItemCard, notesPageBrief, notesPageOf, notesPasteBrief, type NotesItemRef } from "./notesItem";
import type { CardQuestion } from "./questionCard";

export async function loadNotesItemBrief(pagePath: string | null, ref: NotesItemRef): Promise<string | null> {
  const page = notesPageOf(pagePath);
  if (!page) return null;
  try {
    const note = (await loadNotesForKey(page.key, page.lang))?.[page.subtopic];
    return note ? notesItemBrief(note, ref) : null;
  } catch (err) {
    console.error("V: notes chapter unavailable", page.key, err);
    return null;
  }
}

/** The notes topic the student's page shows (0400), with its text when the message is about it. */
export async function loadNotesPageBrief(pagePath: string | null, message: string): Promise<string | null> {
  const page = notesPageOf(pagePath);
  if (!page) return null;
  try {
    const note = (await loadNotesForKey(page.key, page.lang))?.[page.subtopic];
    if (!note) return null;
    const { NOTES_CHAPTER_INDEX } = await import("@/lib/notes/chapterIndex");
    const chapter = NOTES_CHAPTER_INDEX.find((c) => `${c.subjectRoute}/${c.chapterSlug}` === page.key);
    return notesPageBrief(note, { chapter: chapter ? `${chapter.chapterName} (${chapter.examName})` : null, full: asksAboutPage(message) });
  } catch (err) {
    console.error("V: notes chapter unavailable", page.key, err);
    return null;
  }
}

/** A question pasted on a notes page, if it is one of that page's own questions (2026-11-19). */
export async function loadNotesPasteBrief(pagePath: string | null, text: string): Promise<string | null> {
  const page = notesPageOf(pagePath);
  if (!page) return null;
  try {
    const note = (await loadNotesForKey(page.key, page.lang))?.[page.subtopic];
    return note ? notesPasteBrief(note, text) : null;
  } catch (err) {
    console.error("V: notes chapter unavailable", page.key, err);
    return null;
  }
}

/** The card shown above an Ask V tap on a notes item (2026-10-23): its prompt, never its answer. */
export async function loadNotesItemCard(pagePath: string, ref: NotesItemRef): Promise<CardQuestion | null> {
  const page = notesPageOf(pagePath);
  if (!page) return null;
  try {
    const note = (await loadNotesForKey(page.key, page.lang))?.[page.subtopic];
    return note ? notesItemCard(note, ref, pagePath) : null;
  } catch (err) {
    console.error("V: notes chapter unavailable", page.key, err);
    return null;
  }
}
