import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_LA_PARALLEL_NOTE } from "./parallel";

export { AIS9_MCLINES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-maths/lines-and-angles/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-la-` here and `ais9la-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/lines-and-angles.ts). Order matches `subtopicOrder`.
 */
export const AIS9_MCLINES_NOTES: Record<string, SubtopicNote> = {
  "ais9-la-parallel": AIS9_LA_PARALLEL_NOTE,
};

export const AIS9_MCLINES_SLUGS = Object.keys(AIS9_MCLINES_NOTES);
