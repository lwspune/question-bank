import type { SubtopicNote } from "@/app/notes/_types";
import { RT_MA_AP_BASICS_NOTE } from "./basics";
import { RT_MA_AP_NTH_NOTE } from "./nth";
import { RT_MA_AP_SUM_NOTE } from "./sum";

export { RT_MA_AP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-maths/arithmetic-progressions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rtm-ap-` here and `rtmap-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_MA_AP_NOTES: Record<string, SubtopicNote> = {
  "rtm-ap-basics": RT_MA_AP_BASICS_NOTE,
  "rtm-ap-nth": RT_MA_AP_NTH_NOTE,
  "rtm-ap-sum": RT_MA_AP_SUM_NOTE,
};

export const RT_MA_AP_SLUGS = Object.keys(RT_MA_AP_NOTES);
