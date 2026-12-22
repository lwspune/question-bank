import type { SubtopicNote } from "@/app/notes/_types";
import { RT_SC_PC_EARLY_NOTE } from "./early";
import { RT_SC_PC_MODERN_NOTE } from "./modern";

export { RT_SC_PC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-science/periodic-classification-of-elements/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rts-pc-` here and `rtspc-` on concept slugs.
 *
 * 2 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_SC_PC_NOTES: Record<string, SubtopicNote> = {
  "rts-pc-early": RT_SC_PC_EARLY_NOTE,
  "rts-pc-modern": RT_SC_PC_MODERN_NOTE,
};

export const RT_SC_PC_SLUGS = Object.keys(RT_SC_PC_NOTES);
