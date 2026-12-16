import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_SE_NUMBERS_NOTE } from "./numbers";
import { AIS9_SE_FIGURES_NOTE } from "./figures";

export { AIS9_INSERIES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-intelligence/series/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-se-` here and `ais9se-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/series.ts). Order matches `subtopicOrder`.
 */
export const AIS9_INSERIES_NOTES: Record<string, SubtopicNote> = {
  "ais9-se-numbers": AIS9_SE_NUMBERS_NOTE,
  "ais9-se-figures": AIS9_SE_FIGURES_NOTE,
};

export const AIS9_INSERIES_SLUGS = Object.keys(AIS9_INSERIES_NOTES);
