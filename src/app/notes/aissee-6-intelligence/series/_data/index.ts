import type { SubtopicNote } from "@/app/notes/_types";
import { AIS6_SE_NUMBERS_NOTE } from "./numbers";
import { AIS6_SE_LETTERS_NOTE } from "./letters";
import { AIS6_SE_PATTERNS_NOTE } from "./patterns";

export { AIS6_SERIES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-6-intelligence/series/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais6-se-` here and `ais6se-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-6/series.ts). Order matches `subtopicOrder`.
 */
export const AIS6_SERIES_NOTES: Record<string, SubtopicNote> = {
  "ais6-se-numbers": AIS6_SE_NUMBERS_NOTE,
  "ais6-se-letters": AIS6_SE_LETTERS_NOTE,
  "ais6-se-patterns": AIS6_SE_PATTERNS_NOTE,
};

export const AIS6_SERIES_SLUGS = Object.keys(AIS6_SERIES_NOTES);
