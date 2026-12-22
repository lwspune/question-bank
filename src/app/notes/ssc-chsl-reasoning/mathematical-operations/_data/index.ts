import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_RMO_SUBSTITUTION_NOTE } from "./substitution";
import { CHSL_RMO_VALUE_NOTE } from "./value";
import { CHSL_RMO_MAKE_TRUE_NOTE } from "./make-true";
import { CHSL_RMO_HIDDEN_NOTE } from "./hidden";

export { CHSL_MATHEMATICAL_OPERATIONS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-reasoning/mathematical-operations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-rmo-` here and `chslrmo-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/mathematical-operations.ts). Order matches `subtopicOrder`.
 */
export const CHSL_MATHEMATICAL_OPERATIONS_NOTES: Record<string, SubtopicNote> = {
  "chsl-rmo-substitution": CHSL_RMO_SUBSTITUTION_NOTE,
  "chsl-rmo-value": CHSL_RMO_VALUE_NOTE,
  "chsl-rmo-make-true": CHSL_RMO_MAKE_TRUE_NOTE,
  "chsl-rmo-hidden": CHSL_RMO_HIDDEN_NOTE,
};

export const CHSL_MATHEMATICAL_OPERATIONS_SLUGS = Object.keys(CHSL_MATHEMATICAL_OPERATIONS_NOTES);
