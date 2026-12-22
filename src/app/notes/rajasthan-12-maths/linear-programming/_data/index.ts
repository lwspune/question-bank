import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_MA_LP_GRAPHICAL_NOTE } from "./graphical";

export { RJ_MA_LP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-maths/linear-programming/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjm-lp-` here and `rjmlp-` on concept slugs.
 *
 * 1 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_MA_LP_NOTES: Record<string, SubtopicNote> = {
  "rjm-lp-graphical": RJ_MA_LP_GRAPHICAL_NOTE,
};

export const RJ_MA_LP_SLUGS = Object.keys(RJ_MA_LP_NOTES);
