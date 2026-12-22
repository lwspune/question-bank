import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_AI_SQUARES_NOTE } from "./squares";
import { RRU_AI_CUBES_NOTE } from "./cubes";

export { RRU_ALGEBRAIC_IDENTITIES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-maths/algebraic-identities/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-ai-` here and `rruai-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/algebraic-identities.ts). Order matches `subtopicOrder`.
 */
export const RRU_ALGEBRAIC_IDENTITIES_NOTES: Record<string, SubtopicNote> = {
  "rru-ai-squares": RRU_AI_SQUARES_NOTE,
  "rru-ai-cubes": RRU_AI_CUBES_NOTE,
};

export const RRU_ALGEBRAIC_IDENTITIES_SLUGS = Object.keys(RRU_ALGEBRAIC_IDENTITIES_NOTES);
