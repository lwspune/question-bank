import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_PP_BASICS_NOTE } from "./basics";
import { RRU_PP_SUCCESSIVE_NOTE } from "./successive";
import { RRU_PP_PROFIT_NOTE } from "./profit";
import { RRU_PP_DISCOUNT_NOTE } from "./discount";
import { RRU_PP_EQUIVALENT_NOTE } from "./equivalent";
import { RRU_PP_SCHEMES_NOTE } from "./schemes";
import { RRU_PP_WEIGHTS_NOTE } from "./weights";

export { RRU_PERCENTAGE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-maths/percentage/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `rru-pp-` here and `rrupp-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/percentage.ts). Order matches `subtopicOrder`.
 */
export const RRU_PERCENTAGE_NOTES: Record<string, SubtopicNote> = {
  "rru-pp-basics": RRU_PP_BASICS_NOTE,
  "rru-pp-successive": RRU_PP_SUCCESSIVE_NOTE,
  "rru-pp-profit": RRU_PP_PROFIT_NOTE,
  "rru-pp-discount": RRU_PP_DISCOUNT_NOTE,
  "rru-pp-equivalent": RRU_PP_EQUIVALENT_NOTE,
  "rru-pp-schemes": RRU_PP_SCHEMES_NOTE,
  "rru-pp-weights": RRU_PP_WEIGHTS_NOTE,
};

export const RRU_PERCENTAGE_SLUGS = Object.keys(RRU_PERCENTAGE_NOTES);
