import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_RAL_POSITIONS_NOTE } from "./positions";
import { RRU_RAL_ARRANGING_NOTE } from "./arranging";
import { RRU_RAL_SHIFTS_NOTE } from "./shifts";
import { RRU_RAL_DIGITS_NOTE } from "./digits";

export { RRU_ALPHABET_NUMBER_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-reasoning/alphabet-number/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `rru-ral-` here and `rrural-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/alphabet-number.ts). Order matches `subtopicOrder`.
 */
export const RRU_ALPHABET_NUMBER_NOTES: Record<string, SubtopicNote> = {
  "rru-ral-positions": RRU_RAL_POSITIONS_NOTE,
  "rru-ral-arranging": RRU_RAL_ARRANGING_NOTE,
  "rru-ral-shifts": RRU_RAL_SHIFTS_NOTE,
  "rru-ral-digits": RRU_RAL_DIGITS_NOTE,
};

export const RRU_ALPHABET_NUMBER_SLUGS = Object.keys(RRU_ALPHABET_NUMBER_NOTES);
