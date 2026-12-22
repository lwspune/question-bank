import type { SubtopicNote } from "@/app/notes/_types";
import { RT_SS_WR_SCARCITY_NOTE } from "./scarcity";
import { RT_SS_WR_PROJECTS_NOTE } from "./projects";
import { RT_SS_WR_OPPOSITION_NOTE } from "./opposition";
import { RT_SS_WR_HARVESTING_NOTE } from "./harvesting";

export { RT_SS_WR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-social-science/water-resources/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rtx-wr-` here and `rtxwr-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_SS_WR_NOTES: Record<string, SubtopicNote> = {
  "rtx-wr-scarcity": RT_SS_WR_SCARCITY_NOTE,
  "rtx-wr-projects": RT_SS_WR_PROJECTS_NOTE,
  "rtx-wr-opposition": RT_SS_WR_OPPOSITION_NOTE,
  "rtx-wr-harvesting": RT_SS_WR_HARVESTING_NOTE,
};

export const RT_SS_WR_SLUGS = Object.keys(RT_SS_WR_NOTES);
