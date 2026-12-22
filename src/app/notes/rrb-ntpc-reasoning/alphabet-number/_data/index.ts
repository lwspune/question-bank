import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_RAL_NUMBERS_NOTE } from "./numbers";
import { RRB_RAL_DIGITS_NOTE } from "./digits";
import { RRB_RAL_ARRANGING_NOTE } from "./arranging";
import { RRB_RAL_ROWS_NOTE } from "./rows";

export { RRB_ALPHABET_NUMBER_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-reasoning/alphabet-number/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-ral-` here and `rrbral-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/alphabet-number.ts). Order matches `subtopicOrder`.
 */
export const RRB_ALPHABET_NUMBER_NOTES: Record<string, SubtopicNote> = {
  "rrb-ral-numbers": RRB_RAL_NUMBERS_NOTE,
  "rrb-ral-digits": RRB_RAL_DIGITS_NOTE,
  "rrb-ral-arranging": RRB_RAL_ARRANGING_NOTE,
  "rrb-ral-rows": RRB_RAL_ROWS_NOTE,
};

export const RRB_ALPHABET_NUMBER_SLUGS = Object.keys(RRB_ALPHABET_NUMBER_NOTES);
