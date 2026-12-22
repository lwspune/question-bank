import type { SubtopicNote } from "@/app/notes/_types";
import { C2_SC_NP_PHENOMENA_NOTE } from "./phenomena";

export { C2_SC_NP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ctet-paper-2-science/natural-phenomena/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `c2s-np-` here and `c2snp-` on concept slugs.
 *
 * 1 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const C2_SC_NP_NOTES: Record<string, SubtopicNote> = {
  "c2s-np-phenomena": C2_SC_NP_PHENOMENA_NOTE,
};

export const C2_SC_NP_SLUGS = Object.keys(C2_SC_NP_NOTES);
