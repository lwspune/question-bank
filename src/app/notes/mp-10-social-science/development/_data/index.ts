import type { SubtopicNote } from "@/app/notes/_types";
import { MT_SS_DV_GOALS_NOTE } from "./goals";
import { MT_SS_DV_COMPARE_NOTE } from "./compare";

export { MT_SS_DV_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-social-science/development/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mtx-dv-` here and `mtxdv-` on concept slugs.
 *
 * 2 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_SS_DV_NOTES: Record<string, SubtopicNote> = {
  "mtx-dv-goals": MT_SS_DV_GOALS_NOTE,
  "mtx-dv-compare": MT_SS_DV_COMPARE_NOTE,
};

export const MT_SS_DV_SLUGS = Object.keys(MT_SS_DV_NOTES);
