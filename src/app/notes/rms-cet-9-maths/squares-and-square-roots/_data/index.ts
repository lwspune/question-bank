import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_SQ_SQUARES_NOTE } from "./squares";

export { RMS9_SQUARES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-maths/squares-and-square-roots/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-sq-` here and `rms9sq-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/squares-and-square-roots.ts). Order matches `subtopicOrder`.
 */
export const RMS9_SQUARES_NOTES: Record<string, SubtopicNote> = {
  "rms9-sq-squares": RMS9_SQ_SQUARES_NOTE,
};

export const RMS9_SQUARES_SLUGS = Object.keys(RMS9_SQUARES_NOTES);
