import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_DH_DATA_NOTE } from "./data";

export { RMS9_DATA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-maths/data-handling/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-dh-` here and `rms9dh-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/data-handling.ts). Order matches `subtopicOrder`.
 */
export const RMS9_DATA_NOTES: Record<string, SubtopicNote> = {
  "rms9-dh-data": RMS9_DH_DATA_NOTE,
};

export const RMS9_DATA_SLUGS = Object.keys(RMS9_DATA_NOTES);
