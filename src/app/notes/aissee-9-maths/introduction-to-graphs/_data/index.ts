import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_IG_COORDINATES_NOTE } from "./coordinates";

export { AIS9_MCGRAPHS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-maths/introduction-to-graphs/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-ig-` here and `ais9ig-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/introduction-to-graphs.ts). Order matches `subtopicOrder`.
 */
export const AIS9_MCGRAPHS_NOTES: Record<string, SubtopicNote> = {
  "ais9-ig-coordinates": AIS9_IG_COORDINATES_NOTE,
};

export const AIS9_MCGRAPHS_SLUGS = Object.keys(AIS9_MCGRAPHS_NOTES);
