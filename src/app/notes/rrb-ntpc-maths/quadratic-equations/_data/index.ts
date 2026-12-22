import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_QE_SOLVE_NOTE } from "./solve";
import { RRB_QE_DISCRIMINANT_NOTE } from "./discriminant";

export { RRB_QUADRATIC_EQUATIONS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-maths/quadratic-equations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-qe-` here and `rrbqe-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/quadratic-equations.ts). Order matches `subtopicOrder`.
 */
export const RRB_QUADRATIC_EQUATIONS_NOTES: Record<string, SubtopicNote> = {
  "rrb-qe-solve": RRB_QE_SOLVE_NOTE,
  "rrb-qe-discriminant": RRB_QE_DISCRIMINANT_NOTE,
};

export const RRB_QUADRATIC_EQUATIONS_SLUGS = Object.keys(RRB_QUADRATIC_EQUATIONS_NOTES);
