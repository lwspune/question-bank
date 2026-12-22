import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_AI_SQUARES_NOTE } from "./squares";
import { CHSL_AI_CUBES_NOTE } from "./cubes";

export { CHSL_ALGEBRAIC_IDENTITIES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-maths/algebraic-identities/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-ai-` here and `chslai-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/algebraic-identities.ts). Order matches `subtopicOrder`.
 */
export const CHSL_ALGEBRAIC_IDENTITIES_NOTES: Record<string, SubtopicNote> = {
  "chsl-ai-squares": CHSL_AI_SQUARES_NOTE,
  "chsl-ai-cubes": CHSL_AI_CUBES_NOTE,
};

export const CHSL_ALGEBRAIC_IDENTITIES_SLUGS = Object.keys(CHSL_ALGEBRAIC_IDENTITIES_NOTES);
