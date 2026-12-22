import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_NS_TYPES_NOTE } from "./types";
import { CHSL_NS_TESTS_NOTE } from "./tests";
import { CHSL_NS_DIVISION_NOTE } from "./division";

export { CHSL_NUMBER_SYSTEM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-maths/number-system/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-ns-` here and `chslns-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/number-system.ts). Order matches `subtopicOrder`.
 */
export const CHSL_NUMBER_SYSTEM_NOTES: Record<string, SubtopicNote> = {
  "chsl-ns-types": CHSL_NS_TYPES_NOTE,
  "chsl-ns-tests": CHSL_NS_TESTS_NOTE,
  "chsl-ns-division": CHSL_NS_DIVISION_NOTE,
};

export const CHSL_NUMBER_SYSTEM_SLUGS = Object.keys(CHSL_NUMBER_SYSTEM_NOTES);
