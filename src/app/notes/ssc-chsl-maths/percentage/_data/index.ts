import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_PP_BASICS_NOTE } from "./basics";
import { CHSL_PP_SUCCESSIVE_NOTE } from "./successive";
import { CHSL_PP_PROBLEMS_NOTE } from "./problems";
import { CHSL_PP_PROFIT_NOTE } from "./profit";
import { CHSL_PP_DISCOUNT_NOTE } from "./discount";

export { CHSL_PERCENTAGE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-maths/percentage/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-pp-` here and `chslpp-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/percentage.ts). Order matches `subtopicOrder`.
 */
export const CHSL_PERCENTAGE_NOTES: Record<string, SubtopicNote> = {
  "chsl-pp-basics": CHSL_PP_BASICS_NOTE,
  "chsl-pp-successive": CHSL_PP_SUCCESSIVE_NOTE,
  "chsl-pp-problems": CHSL_PP_PROBLEMS_NOTE,
  "chsl-pp-profit": CHSL_PP_PROFIT_NOTE,
  "chsl-pp-discount": CHSL_PP_DISCOUNT_NOTE,
};

export const CHSL_PERCENTAGE_SLUGS = Object.keys(CHSL_PERCENTAGE_NOTES);
