import type { SubtopicNote } from "@/app/notes/_types";
import { C2_SC_MA_MATERIALS_NOTE } from "./materials";

export { C2_SC_MA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ctet-paper-2-science/materials/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `c2s-ma-` here and `c2sma-` on concept slugs.
 *
 * 1 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const C2_SC_MA_NOTES: Record<string, SubtopicNote> = {
  "c2s-ma-materials": C2_SC_MA_MATERIALS_NOTE,
};

export const C2_SC_MA_SLUGS = Object.keys(C2_SC_MA_NOTES);
