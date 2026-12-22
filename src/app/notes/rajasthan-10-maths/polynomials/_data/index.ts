import type { SubtopicNote } from "@/app/notes/_types";
import { RT_MA_PO_GRAPHS_NOTE } from "./graphs";
import { RT_MA_PO_RELATIONS_NOTE } from "./relations";

export { RT_MA_PO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-maths/polynomials/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rtm-po-` here and `rtmpo-` on concept slugs.
 *
 * 2 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_MA_PO_NOTES: Record<string, SubtopicNote> = {
  "rtm-po-graphs": RT_MA_PO_GRAPHS_NOTE,
  "rtm-po-relations": RT_MA_PO_RELATIONS_NOTE,
};

export const RT_MA_PO_SLUGS = Object.keys(RT_MA_PO_NOTES);
