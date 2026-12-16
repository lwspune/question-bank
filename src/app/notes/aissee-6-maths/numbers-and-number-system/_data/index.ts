import type { SubtopicNote } from "@/app/notes/_types";
import { AIS6_NN_PLACE_NOTE } from "./place";
import { AIS6_NN_DIGITS_NOTE } from "./digits";
import { AIS6_NN_ROUNDING_NOTE } from "./rounding";
import { AIS6_NN_ROMAN_NOTE } from "./roman";
import { AIS6_NN_DIVISIBILITY_NOTE } from "./divisibility";
import { AIS6_NN_PRIMES_NOTE } from "./primes";

export { AIS6_NUMBERS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-6-maths/numbers-and-number-system/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais6-nn-` here and `ais6nn-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-6/numbers-and-number-system.ts). Order matches `subtopicOrder`.
 */
export const AIS6_NUMBERS_NOTES: Record<string, SubtopicNote> = {
  "ais6-nn-place": AIS6_NN_PLACE_NOTE,
  "ais6-nn-digits": AIS6_NN_DIGITS_NOTE,
  "ais6-nn-rounding": AIS6_NN_ROUNDING_NOTE,
  "ais6-nn-roman": AIS6_NN_ROMAN_NOTE,
  "ais6-nn-divisibility": AIS6_NN_DIVISIBILITY_NOTE,
  "ais6-nn-primes": AIS6_NN_PRIMES_NOTE,
};

export const AIS6_NUMBERS_SLUGS = Object.keys(AIS6_NUMBERS_NOTES);
