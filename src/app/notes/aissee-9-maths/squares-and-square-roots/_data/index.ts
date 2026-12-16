import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_SQ_SQUARES_NOTE } from "./squares";
import { AIS9_SQ_ROOTS_NOTE } from "./roots";

export { AIS9_MASQUARES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-maths/squares-and-square-roots/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-sq-` here and `ais9sq-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/squares-and-square-roots.ts). Order matches `subtopicOrder`.
 */
export const AIS9_MASQUARES_NOTES: Record<string, SubtopicNote> = {
  "ais9-sq-squares": AIS9_SQ_SQUARES_NOTE,
  "ais9-sq-roots": AIS9_SQ_ROOTS_NOTE,
};

export const AIS9_MASQUARES_SLUGS = Object.keys(AIS9_MASQUARES_NOTES);
