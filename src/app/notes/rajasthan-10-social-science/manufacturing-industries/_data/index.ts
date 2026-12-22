import type { SubtopicNote } from "@/app/notes/_types";
import { RT_SS_MI_AGRO_NOTE } from "./agro";
import { RT_SS_MI_MINERAL_NOTE } from "./mineral";
import { RT_SS_MI_POLLUTION_NOTE } from "./pollution";

export { RT_SS_MI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-social-science/manufacturing-industries/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rtx-mi-` here and `rtxmi-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_SS_MI_NOTES: Record<string, SubtopicNote> = {
  "rtx-mi-agro": RT_SS_MI_AGRO_NOTE,
  "rtx-mi-mineral": RT_SS_MI_MINERAL_NOTE,
  "rtx-mi-pollution": RT_SS_MI_POLLUTION_NOTE,
};

export const RT_SS_MI_SLUGS = Object.keys(RT_SS_MI_NOTES);
