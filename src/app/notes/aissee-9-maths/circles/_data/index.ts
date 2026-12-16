import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_CI_AREA_NOTE } from "./area";

export { AIS9_MCCIRCLES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-maths/circles/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-ci-` here and `ais9ci-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/circles.ts). Order matches `subtopicOrder`.
 */
export const AIS9_MCCIRCLES_NOTES: Record<string, SubtopicNote> = {
  "ais9-ci-area": AIS9_CI_AREA_NOTE,
};

export const AIS9_MCCIRCLES_SLUGS = Object.keys(AIS9_MCCIRCLES_NOTES);
