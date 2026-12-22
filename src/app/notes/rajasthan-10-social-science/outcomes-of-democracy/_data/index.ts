import type { SubtopicNote } from "@/app/notes/_types";
import { RT_SS_OD_ASSESS_NOTE } from "./assess";
import { RT_SS_OD_ACCOUNTABLE_NOTE } from "./accountable";
import { RT_SS_OD_GROWTH_NOTE } from "./growth";
import { RT_SS_OD_DIVERSITY_NOTE } from "./diversity";
import { RT_SS_OD_DIGNITY_NOTE } from "./dignity";

export { RT_SS_OD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-social-science/outcomes-of-democracy/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rtx-od-` here and `rtxod-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_SS_OD_NOTES: Record<string, SubtopicNote> = {
  "rtx-od-assess": RT_SS_OD_ASSESS_NOTE,
  "rtx-od-accountable": RT_SS_OD_ACCOUNTABLE_NOTE,
  "rtx-od-growth": RT_SS_OD_GROWTH_NOTE,
  "rtx-od-diversity": RT_SS_OD_DIVERSITY_NOTE,
  "rtx-od-dignity": RT_SS_OD_DIGNITY_NOTE,
};

export const RT_SS_OD_SLUGS = Object.keys(RT_SS_OD_NOTES);
