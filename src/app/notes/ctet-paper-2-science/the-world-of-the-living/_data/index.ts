import type { SubtopicNote } from "@/app/notes/_types";
import { C2_SC_WL_LIVING_NOTE } from "./living";

export { C2_SC_WL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ctet-paper-2-science/the-world-of-the-living/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `c2s-wl-` here and `c2swl-` on concept slugs.
 *
 * 1 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const C2_SC_WL_NOTES: Record<string, SubtopicNote> = {
  "c2s-wl-living": C2_SC_WL_LIVING_NOTE,
};

export const C2_SC_WL_SLUGS = Object.keys(C2_SC_WL_NOTES);
