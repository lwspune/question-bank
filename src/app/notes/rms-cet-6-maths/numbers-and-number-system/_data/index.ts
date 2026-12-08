import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_NN_PLACE_NOTE } from "./place";
import { RMS6_NN_WHOLE_NOTE } from "./whole";
import { RMS6_NN_PRIMES_NOTE } from "./primes";
import { RMS6_NN_ROMAN_NOTE } from "./roman";

export { RMS6_NUMBERS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-maths/numbers-and-number-system/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-nn-` here and `rms6nn-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/numbers-and-number-system.ts). Order matches `subtopicOrder`.
 */
export const RMS6_NUMBERS_NOTES: Record<string, SubtopicNote> = {
  "rms6-nn-place": RMS6_NN_PLACE_NOTE,
  "rms6-nn-whole": RMS6_NN_WHOLE_NOTE,
  "rms6-nn-primes": RMS6_NN_PRIMES_NOTE,
  "rms6-nn-roman": RMS6_NN_ROMAN_NOTE,
};

export const RMS6_NUMBERS_SLUGS = Object.keys(RMS6_NUMBERS_NOTES);
