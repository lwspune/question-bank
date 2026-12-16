import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_EM_CURRENT_NOTE } from "./current";

export { AIS9_SCELECTRICITY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-science/electricity-and-magnetism/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-em-` here and `ais9em-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/electricity-and-magnetism.ts). Order matches `subtopicOrder`.
 */
export const AIS9_SCELECTRICITY_NOTES: Record<string, SubtopicNote> = {
  "ais9-em-current": AIS9_EM_CURRENT_NOTE,
};

export const AIS9_SCELECTRICITY_SLUGS = Object.keys(AIS9_SCELECTRICITY_NOTES);
