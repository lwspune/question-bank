import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_RSE_LETTERS_NOTE } from "./letters";
import { CHSL_RSE_BLANKS_NOTE } from "./blanks";
import { CHSL_RSE_DIFFERENCES_NOTE } from "./differences";
import { CHSL_RSE_MULTIPLY_NOTE } from "./multiply";
import { CHSL_RSE_POWERS_NOTE } from "./powers";
import { CHSL_RSE_ALPHANUMERIC_NOTE } from "./alphanumeric";

export { CHSL_SERIES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-reasoning/series/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-rse-` here and `chslrse-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/series.ts). Order matches `subtopicOrder`.
 */
export const CHSL_SERIES_NOTES: Record<string, SubtopicNote> = {
  "chsl-rse-letters": CHSL_RSE_LETTERS_NOTE,
  "chsl-rse-blanks": CHSL_RSE_BLANKS_NOTE,
  "chsl-rse-differences": CHSL_RSE_DIFFERENCES_NOTE,
  "chsl-rse-multiply": CHSL_RSE_MULTIPLY_NOTE,
  "chsl-rse-powers": CHSL_RSE_POWERS_NOTE,
  "chsl-rse-alphanumeric": CHSL_RSE_ALPHANUMERIC_NOTE,
};

export const CHSL_SERIES_SLUGS = Object.keys(CHSL_SERIES_NOTES);
