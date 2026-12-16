import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_CP_CROPS_NOTE } from "./crops";

export { AIS9_SCCROPS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-science/crop-production-and-management/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-cp-` here and `ais9cp-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/crop-production-and-management.ts). Order matches `subtopicOrder`.
 */
export const AIS9_SCCROPS_NOTES: Record<string, SubtopicNote> = {
  "ais9-cp-crops": AIS9_CP_CROPS_NOTE,
};

export const AIS9_SCCROPS_SLUGS = Object.keys(AIS9_SCCROPS_NOTES);
