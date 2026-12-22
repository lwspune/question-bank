import type { SubtopicNote } from "@/app/notes/_types";
import { C2_SC_HT_CIRCUITS_NOTE } from "./circuits";
import { C2_SC_HT_MAGNETS_NOTE } from "./magnets";

export { C2_SC_HT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ctet-paper-2-science/how-things-work/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `c2s-ht-` here and `c2sht-` on concept slugs.
 *
 * 2 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const C2_SC_HT_NOTES: Record<string, SubtopicNote> = {
  "c2s-ht-circuits": C2_SC_HT_CIRCUITS_NOTE,
  "c2s-ht-magnets": C2_SC_HT_MAGNETS_NOTE,
};

export const C2_SC_HT_SLUGS = Object.keys(C2_SC_HT_NOTES);
