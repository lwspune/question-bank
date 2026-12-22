import type { SubtopicNote } from "@/app/notes/_types";
import { RT_SS_RD_TYPES_NOTE } from "./types";
import { RT_SS_RD_PLANNING_NOTE } from "./planning";
import { RT_SS_RD_LAND_NOTE } from "./land";
import { RT_SS_RD_SOIL_NOTE } from "./soil";

export { RT_SS_RD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-social-science/resources-and-development/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rtx-rd-` here and `rtxrd-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_SS_RD_NOTES: Record<string, SubtopicNote> = {
  "rtx-rd-types": RT_SS_RD_TYPES_NOTE,
  "rtx-rd-planning": RT_SS_RD_PLANNING_NOTE,
  "rtx-rd-land": RT_SS_RD_LAND_NOTE,
  "rtx-rd-soil": RT_SS_RD_SOIL_NOTE,
};

export const RT_SS_RD_SLUGS = Object.keys(RT_SS_RD_NOTES);
