import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_CAT_ATOMS_NOTE } from "./atoms";

export { RRU_ATOMIC_STRUCTURE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-chemistry/atomic-structure/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-cat-` here and `rrucat-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/atomic-structure.ts). Order matches `subtopicOrder`.
 */
export const RRU_ATOMIC_STRUCTURE_NOTES: Record<string, SubtopicNote> = {
  "rru-cat-atoms": RRU_CAT_ATOMS_NOTE,
};

export const RRU_ATOMIC_STRUCTURE_SLUGS = Object.keys(RRU_ATOMIC_STRUCTURE_NOTES);
