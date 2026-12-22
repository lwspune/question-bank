import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_QU_PROPERTIES_NOTE } from "./properties";
import { RRU_QU_DIAGONALS_NOTE } from "./diagonals";

export { RRU_QUADRILATERALS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-maths/quadrilaterals/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-qu-` here and `rruqu-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/quadrilaterals.ts). Order matches `subtopicOrder`.
 */
export const RRU_QUADRILATERALS_NOTES: Record<string, SubtopicNote> = {
  "rru-qu-properties": RRU_QU_PROPERTIES_NOTE,
  "rru-qu-diagonals": RRU_QU_DIAGONALS_NOTE,
};

export const RRU_QUADRILATERALS_SLUGS = Object.keys(RRU_QUADRILATERALS_NOTES);
