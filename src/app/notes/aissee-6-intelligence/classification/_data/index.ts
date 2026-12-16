import type { SubtopicNote } from "@/app/notes/_types";
import { AIS6_CL_WORDS_NOTE } from "./words";
import { AIS6_CL_PATTERNS_NOTE } from "./patterns";

export { AIS6_CLASSIFICATION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-6-intelligence/classification/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais6-cl-` here and `ais6cl-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-6/classification.ts). Order matches `subtopicOrder`.
 */
export const AIS6_CLASSIFICATION_NOTES: Record<string, SubtopicNote> = {
  "ais6-cl-words": AIS6_CL_WORDS_NOTE,
  "ais6-cl-patterns": AIS6_CL_PATTERNS_NOTE,
};

export const AIS6_CLASSIFICATION_SLUGS = Object.keys(AIS6_CLASSIFICATION_NOTES);
