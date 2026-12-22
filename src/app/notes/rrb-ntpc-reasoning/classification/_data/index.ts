import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_RCL_TRIADS_NOTE } from "./triads";
import { RRB_RCL_PAIRS_NOTE } from "./pairs";

export { RRB_CLASSIFICATION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-reasoning/classification/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-rcl-` here and `rrbrcl-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/classification.ts). Order matches `subtopicOrder`.
 */
export const RRB_CLASSIFICATION_NOTES: Record<string, SubtopicNote> = {
  "rrb-rcl-triads": RRB_RCL_TRIADS_NOTE,
  "rrb-rcl-pairs": RRB_RCL_PAIRS_NOTE,
};

export const RRB_CLASSIFICATION_SLUGS = Object.keys(RRB_CLASSIFICATION_NOTES);
