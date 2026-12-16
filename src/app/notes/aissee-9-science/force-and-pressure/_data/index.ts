import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_FP_PRESSURE_NOTE } from "./pressure";

export { AIS9_SCFORCE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-science/force-and-pressure/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-fp-` here and `ais9fp-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/force-and-pressure.ts). Order matches `subtopicOrder`.
 */
export const AIS9_SCFORCE_NOTES: Record<string, SubtopicNote> = {
  "ais9-fp-pressure": AIS9_FP_PRESSURE_NOTE,
};

export const AIS9_SCFORCE_SLUGS = Object.keys(AIS9_SCFORCE_NOTES);
