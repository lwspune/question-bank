import type { SubtopicNote } from "@/app/notes/_types";
import { RT_SS_AG_FARMING_NOTE } from "./farming";
import { RT_SS_AG_SEASONS_NOTE } from "./seasons";
import { RT_SS_AG_REFORMS_NOTE } from "./reforms";

export { RT_SS_AG_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-social-science/agriculture/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rtx-ag-` here and `rtxag-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_SS_AG_NOTES: Record<string, SubtopicNote> = {
  "rtx-ag-farming": RT_SS_AG_FARMING_NOTE,
  "rtx-ag-seasons": RT_SS_AG_SEASONS_NOTE,
  "rtx-ag-reforms": RT_SS_AG_REFORMS_NOTE,
};

export const RT_SS_AG_SLUGS = Object.keys(RT_SS_AG_NOTES);
