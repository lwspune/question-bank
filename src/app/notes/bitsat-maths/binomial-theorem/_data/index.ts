import type { SubtopicNote } from "@/app/notes/_types";
import { BITM_BT_TERMS_NOTE } from "./terms";
import { BITM_BT_SUMS_NOTE } from "./sums";

export { BITM_BT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-maths/binomial-theorem/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitm-bt-` here, `bitmbt-` on concepts.
 */
export const BITM_BT_NOTES: Record<string, SubtopicNote> = {
  "bitm-bt-terms": BITM_BT_TERMS_NOTE,
  "bitm-bt-sums": BITM_BT_SUMS_NOTE,
};

export const BITM_BT_SLUGS = Object.keys(BITM_BT_NOTES);
