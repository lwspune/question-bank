import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_LE_SOLVE_NOTE } from "./solve";
import { RRB_LE_WORD_NOTE } from "./word";

export { RRB_LINEAR_EQUATIONS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-maths/linear-equations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-le-` here and `rrble-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/linear-equations.ts). Order matches `subtopicOrder`.
 */
export const RRB_LINEAR_EQUATIONS_NOTES: Record<string, SubtopicNote> = {
  "rrb-le-solve": RRB_LE_SOLVE_NOTE,
  "rrb-le-word": RRB_LE_WORD_NOTE,
};

export const RRB_LINEAR_EQUATIONS_SLUGS = Object.keys(RRB_LINEAR_EQUATIONS_NOTES);
