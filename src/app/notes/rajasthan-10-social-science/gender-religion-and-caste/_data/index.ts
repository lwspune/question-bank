import type { SubtopicNote } from "@/app/notes/_types";
import { RT_SS_GR_WOMEN_NOTE } from "./women";
import { RT_SS_GR_RELIGION_NOTE } from "./religion";
import { RT_SS_GR_CASTE_NOTE } from "./caste";

export { RT_SS_GR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-social-science/gender-religion-and-caste/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rtx-gr-` here and `rtxgr-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_SS_GR_NOTES: Record<string, SubtopicNote> = {
  "rtx-gr-women": RT_SS_GR_WOMEN_NOTE,
  "rtx-gr-religion": RT_SS_GR_RELIGION_NOTE,
  "rtx-gr-caste": RT_SS_GR_CASTE_NOTE,
};

export const RT_SS_GR_SLUGS = Object.keys(RT_SS_GR_NOTES);
