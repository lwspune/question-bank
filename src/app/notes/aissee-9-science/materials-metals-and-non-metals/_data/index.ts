import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_MN_PROPERTIES_NOTE } from "./properties";

export { AIS9_SCMETALS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-science/materials-metals-and-non-metals/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-mn-` here and `ais9mn-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/materials-metals-and-non-metals.ts). Order matches `subtopicOrder`.
 */
export const AIS9_SCMETALS_NOTES: Record<string, SubtopicNote> = {
  "ais9-mn-properties": AIS9_MN_PROPERTIES_NOTE,
};

export const AIS9_SCMETALS_SLUGS = Object.keys(AIS9_SCMETALS_NOTES);
