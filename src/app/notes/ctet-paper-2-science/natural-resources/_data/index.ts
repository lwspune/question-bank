import type { SubtopicNote } from "@/app/notes/_types";
import { C2_SC_NR_RESOURCES_NOTE } from "./resources";

export { C2_SC_NR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ctet-paper-2-science/natural-resources/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `c2s-nr-` here and `c2snr-` on concept slugs.
 *
 * 1 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const C2_SC_NR_NOTES: Record<string, SubtopicNote> = {
  "c2s-nr-resources": C2_SC_NR_RESOURCES_NOTE,
};

export const C2_SC_NR_SLUGS = Object.keys(C2_SC_NR_NOTES);
