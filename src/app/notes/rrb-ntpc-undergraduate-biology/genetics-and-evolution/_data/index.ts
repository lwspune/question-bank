import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_GE_HEREDITY_NOTE } from "./heredity";

export { RRU_GENETICS_AND_EVOLUTION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-biology/genetics-and-evolution/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-ge-` here and `rruge-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/genetics-and-evolution.ts). Order matches `subtopicOrder`.
 */
export const RRU_GENETICS_AND_EVOLUTION_NOTES: Record<string, SubtopicNote> = {
  "rru-ge-heredity": RRU_GE_HEREDITY_NOTE,
};

export const RRU_GENETICS_AND_EVOLUTION_SLUGS = Object.keys(RRU_GENETICS_AND_EVOLUTION_NOTES);
