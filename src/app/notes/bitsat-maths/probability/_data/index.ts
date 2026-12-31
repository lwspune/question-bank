import type { SubtopicNote } from "@/app/notes/_types";
import { BITM_PR_OUTCOMES_NOTE } from "./outcomes";
import { BITM_PR_COND_NOTE } from "./cond";

export { BITM_PR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-maths/probability/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitm-pr-` here, `bitmpr-` on concepts.
 */
export const BITM_PR_NOTES: Record<string, SubtopicNote> = {
  "bitm-pr-outcomes": BITM_PR_OUTCOMES_NOTE,
  "bitm-pr-cond": BITM_PR_COND_NOTE,
};

export const BITM_PR_SLUGS = Object.keys(BITM_PR_NOTES);
