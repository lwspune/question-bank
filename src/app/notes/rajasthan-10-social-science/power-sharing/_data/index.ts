import type { SubtopicNote } from "@/app/notes/_types";
import { RT_SS_PS_COUNTRIES_NOTE } from "./countries";
import { RT_SS_PS_MAJORITY_NOTE } from "./majority";
import { RT_SS_PS_BELGIAN_NOTE } from "./belgian";
import { RT_SS_PS_FORMS_NOTE } from "./forms";

export { RT_SS_PS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-social-science/power-sharing/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rtx-ps-` here and `rtxps-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_SS_PS_NOTES: Record<string, SubtopicNote> = {
  "rtx-ps-countries": RT_SS_PS_COUNTRIES_NOTE,
  "rtx-ps-majority": RT_SS_PS_MAJORITY_NOTE,
  "rtx-ps-belgian": RT_SS_PS_BELGIAN_NOTE,
  "rtx-ps-forms": RT_SS_PS_FORMS_NOTE,
};

export const RT_SS_PS_SLUGS = Object.keys(RT_SS_PS_NOTES);
