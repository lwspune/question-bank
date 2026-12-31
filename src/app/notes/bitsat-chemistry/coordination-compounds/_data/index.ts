import type { SubtopicNote } from "@/app/notes/_types";
import { BITC_CC_WERNER_NOTE } from "./werner";
import { BITC_CC_BONDING_NOTE } from "./bonding";

export { BITC_CC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-chemistry/coordination-compounds/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitc-cc-` here, `bitccc-` on concepts.
 */
export const BITC_CC_NOTES: Record<string, SubtopicNote> = {
  "bitc-cc-werner": BITC_CC_WERNER_NOTE,
  "bitc-cc-bonding": BITC_CC_BONDING_NOTE,
};

export const BITC_CC_SLUGS = Object.keys(BITC_CC_NOTES);
