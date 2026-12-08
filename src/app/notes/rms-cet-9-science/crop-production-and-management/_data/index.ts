import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_CP_FARMING_NOTE } from "./farming";

export { RMS9_CROPS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-science/crop-production-and-management/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-cp-` here and `rms9cp-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/crop-production-and-management.ts). Order matches `subtopicOrder`.
 */
export const RMS9_CROPS_NOTES: Record<string, SubtopicNote> = {
  "rms9-cp-farming": RMS9_CP_FARMING_NOTE,
};

export const RMS9_CROPS_SLUGS = Object.keys(RMS9_CROPS_NOTES);
