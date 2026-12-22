import type { SubtopicNote } from "@/app/notes/_types";
import { RT_MA_IT_RATIOS_NOTE } from "./ratios";
import { RT_MA_IT_ANGLES_NOTE } from "./angles";
import { RT_MA_IT_IDENTITIES_NOTE } from "./identities";

export { RT_MA_IT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-maths/introduction-to-trigonometry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rtm-it-` here and `rtmit-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_MA_IT_NOTES: Record<string, SubtopicNote> = {
  "rtm-it-ratios": RT_MA_IT_RATIOS_NOTE,
  "rtm-it-angles": RT_MA_IT_ANGLES_NOTE,
  "rtm-it-identities": RT_MA_IT_IDENTITIES_NOTE,
};

export const RT_MA_IT_SLUGS = Object.keys(RT_MA_IT_NOTES);
