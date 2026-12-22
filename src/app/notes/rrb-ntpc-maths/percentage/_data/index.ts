import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_PP_BASICS_NOTE } from "./basics";
import { RRB_PP_SUCCESSIVE_NOTE } from "./successive";
import { RRB_PP_PROBLEMS_NOTE } from "./problems";
import { RRB_PP_PROFIT_NOTE } from "./profit";
import { RRB_PP_DISCOUNT_NOTE } from "./discount";
import { RRB_PP_OFFERS_NOTE } from "./offers";
import { RRB_PP_WEIGHTS_NOTE } from "./weights";

export { RRB_PERCENTAGE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-maths/percentage/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-pp-` here and `rrbpp-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/percentage.ts). Order matches `subtopicOrder`.
 */
export const RRB_PERCENTAGE_NOTES: Record<string, SubtopicNote> = {
  "rrb-pp-basics": RRB_PP_BASICS_NOTE,
  "rrb-pp-successive": RRB_PP_SUCCESSIVE_NOTE,
  "rrb-pp-problems": RRB_PP_PROBLEMS_NOTE,
  "rrb-pp-profit": RRB_PP_PROFIT_NOTE,
  "rrb-pp-discount": RRB_PP_DISCOUNT_NOTE,
  "rrb-pp-offers": RRB_PP_OFFERS_NOTE,
  "rrb-pp-weights": RRB_PP_WEIGHTS_NOTE,
};

export const RRB_PERCENTAGE_SLUGS = Object.keys(RRB_PERCENTAGE_NOTES);
