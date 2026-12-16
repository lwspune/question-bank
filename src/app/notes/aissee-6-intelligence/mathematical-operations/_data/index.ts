import type { SubtopicNote } from "@/app/notes/_types";
import { AIS6_MO_SYMBOLS_NOTE } from "./symbols";
import { AIS6_MO_MISSING_NOTE } from "./missing";

export { AIS6_MATH_OPERATIONS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-6-intelligence/mathematical-operations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais6-mo-` here and `ais6mo-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-6/mathematical-operations.ts). Order matches `subtopicOrder`.
 */
export const AIS6_MATH_OPERATIONS_NOTES: Record<string, SubtopicNote> = {
  "ais6-mo-symbols": AIS6_MO_SYMBOLS_NOTE,
  "ais6-mo-missing": AIS6_MO_MISSING_NOTE,
};

export const AIS6_MATH_OPERATIONS_SLUGS = Object.keys(AIS6_MATH_OPERATIONS_NOTES);
