import type { SubtopicNote } from "@/app/notes/_types";
import { RT_SS_DV_PROMISES_NOTE } from "./promises";
import { RT_SS_DV_COMPARE_NOTE } from "./compare";
import { RT_SS_DV_CRITERIA_NOTE } from "./criteria";
import { RT_SS_DV_FACILITIES_NOTE } from "./facilities";
import { RT_SS_DV_SUSTAINABILITY_NOTE } from "./sustainability";

export { RT_SS_DV_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-social-science/development/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rtx-dv-` here and `rtxdv-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_SS_DV_NOTES: Record<string, SubtopicNote> = {
  "rtx-dv-promises": RT_SS_DV_PROMISES_NOTE,
  "rtx-dv-compare": RT_SS_DV_COMPARE_NOTE,
  "rtx-dv-criteria": RT_SS_DV_CRITERIA_NOTE,
  "rtx-dv-facilities": RT_SS_DV_FACILITIES_NOTE,
  "rtx-dv-sustainability": RT_SS_DV_SUSTAINABILITY_NOTE,
};

export const RT_SS_DV_SLUGS = Object.keys(RT_SS_DV_NOTES);
