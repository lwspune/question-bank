import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_QU_PROPERTIES_NOTE } from "./properties";

export { RRB_QUADRILATERALS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-maths/quadrilaterals/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-qu-` here and `rrbqu-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/quadrilaterals.ts). Order matches `subtopicOrder`.
 */
export const RRB_QUADRILATERALS_NOTES: Record<string, SubtopicNote> = {
  "rrb-qu-properties": RRB_QU_PROPERTIES_NOTE,
};

export const RRB_QUADRILATERALS_SLUGS = Object.keys(RRB_QUADRILATERALS_NOTES);
