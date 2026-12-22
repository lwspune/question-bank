import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_LE_SOLVE_NOTE } from "./solve";
import { RRU_LE_WORD_NOTE } from "./word";
import { RRU_LE_SUMS_NOTE } from "./sums";
import { RRU_LE_AGES_NOTE } from "./ages";

export { RRU_LINEAR_EQUATIONS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-maths/linear-equations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-le-` here and `rrule-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/linear-equations.ts). Order matches `subtopicOrder`.
 */
export const RRU_LINEAR_EQUATIONS_NOTES: Record<string, SubtopicNote> = {
  "rru-le-solve": RRU_LE_SOLVE_NOTE,
  "rru-le-word": RRU_LE_WORD_NOTE,
  "rru-le-sums": RRU_LE_SUMS_NOTE,
  "rru-le-ages": RRU_LE_AGES_NOTE,
};

export const RRU_LINEAR_EQUATIONS_SLUGS = Object.keys(RRU_LINEAR_EQUATIONS_NOTES);
