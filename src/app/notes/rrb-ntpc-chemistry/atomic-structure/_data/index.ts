import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_CAT_ATOMS_NOTE } from "./atoms";

export { RRB_ATOMIC_STRUCTURE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-chemistry/atomic-structure/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-cat-` here and `rrbcat-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/atomic-structure.ts). Order matches `subtopicOrder`.
 */
export const RRB_ATOMIC_STRUCTURE_NOTES: Record<string, SubtopicNote> = {
  "rrb-cat-atoms": RRB_CAT_ATOMS_NOTE,
};

export const RRB_ATOMIC_STRUCTURE_SLUGS = Object.keys(RRB_ATOMIC_STRUCTURE_NOTES);
