import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_RCL_LETTERS_NOTE } from "./letters";
import { RRU_RCL_PAIRS_NOTE } from "./pairs";

export { RRU_CLASSIFICATION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-reasoning/classification/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `rru-rcl-` here and `rrurcl-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/classification.ts). Order matches `subtopicOrder`.
 */
export const RRU_CLASSIFICATION_NOTES: Record<string, SubtopicNote> = {
  "rru-rcl-letters": RRU_RCL_LETTERS_NOTE,
  "rru-rcl-pairs": RRU_RCL_PAIRS_NOTE,
};

export const RRU_CLASSIFICATION_SLUGS = Object.keys(RRU_CLASSIFICATION_NOTES);
