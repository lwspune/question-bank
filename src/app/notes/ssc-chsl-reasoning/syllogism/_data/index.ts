import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_RSY_CHAINS_NOTE } from "./chains";
import { CHSL_RSY_NEGATIVES_NOTE } from "./negatives";

export { CHSL_SYLLOGISM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-reasoning/syllogism/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-rsy-` here and `chslrsy-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/syllogism.ts). Order matches `subtopicOrder`.
 */
export const CHSL_SYLLOGISM_NOTES: Record<string, SubtopicNote> = {
  "chsl-rsy-chains": CHSL_RSY_CHAINS_NOTE,
  "chsl-rsy-negatives": CHSL_RSY_NEGATIVES_NOTE,
};

export const CHSL_SYLLOGISM_SLUGS = Object.keys(CHSL_SYLLOGISM_NOTES);
