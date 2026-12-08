import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_AV_TOTAL_NOTE } from "./total";

export { RMS6_AVERAGE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-maths/average/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-av-` here and `rms6av-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/average.ts). Order matches `subtopicOrder`.
 */
export const RMS6_AVERAGE_NOTES: Record<string, SubtopicNote> = {
  "rms6-av-total": RMS6_AV_TOTAL_NOTE,
};

export const RMS6_AVERAGE_SLUGS = Object.keys(RMS6_AVERAGE_NOTES);
