import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_IN_SIMPLE_NOTE } from "./simple";
import { CHSL_IN_FRACTION_NOTE } from "./fraction";
import { CHSL_IN_COMPOUND_NOTE } from "./compound";

export { CHSL_INTEREST_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-maths/interest/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-in-` here and `chslin-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/interest.ts). Order matches `subtopicOrder`.
 */
export const CHSL_INTEREST_NOTES: Record<string, SubtopicNote> = {
  "chsl-in-simple": CHSL_IN_SIMPLE_NOTE,
  "chsl-in-fraction": CHSL_IN_FRACTION_NOTE,
  "chsl-in-compound": CHSL_IN_COMPOUND_NOTE,
};

export const CHSL_INTEREST_SLUGS = Object.keys(CHSL_INTEREST_NOTES);
