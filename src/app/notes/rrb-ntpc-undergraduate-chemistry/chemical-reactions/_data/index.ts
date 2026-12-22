import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_CCR_TYPES_NOTE } from "./types";

export { RRU_CHEMICAL_REACTIONS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-chemistry/chemical-reactions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-ccr-` here and `rruccr-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/chemical-reactions.ts). Order matches `subtopicOrder`.
 */
export const RRU_CHEMICAL_REACTIONS_NOTES: Record<string, SubtopicNote> = {
  "rru-ccr-types": RRU_CCR_TYPES_NOTE,
};

export const RRU_CHEMICAL_REACTIONS_SLUGS = Object.keys(RRU_CHEMICAL_REACTIONS_NOTES);
