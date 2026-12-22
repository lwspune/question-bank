import type { SubtopicNote } from "@/app/notes/_types";
import { MP_MA_LP_GRAPHICAL_NOTE } from "./graphical";

export { MP_MA_LP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-maths/linear-programming/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpm-lp-` here and `mpmlp-` on concept slugs.
 *
 * 1 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_MA_LP_NOTES: Record<string, SubtopicNote> = {
  "mpm-lp-graphical": MP_MA_LP_GRAPHICAL_NOTE,
};

export const MP_MA_LP_SLUGS = Object.keys(MP_MA_LP_NOTES);
