import type { SubtopicNote } from "@/app/notes/_types";
import { RT_SS_FW_BIODIVERSITY_NOTE } from "./biodiversity";
import { RT_SS_FW_CONSERVATION_NOTE } from "./conservation";
import { RT_SS_FW_TYPES_NOTE } from "./types";
import { RT_SS_FW_COMMUNITIES_NOTE } from "./communities";

export { RT_SS_FW_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-social-science/forest-and-wildlife-resources/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rtx-fw-` here and `rtxfw-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_SS_FW_NOTES: Record<string, SubtopicNote> = {
  "rtx-fw-biodiversity": RT_SS_FW_BIODIVERSITY_NOTE,
  "rtx-fw-conservation": RT_SS_FW_CONSERVATION_NOTE,
  "rtx-fw-types": RT_SS_FW_TYPES_NOTE,
  "rtx-fw-communities": RT_SS_FW_COMMUNITIES_NOTE,
};

export const RT_SS_FW_SLUGS = Object.keys(RT_SS_FW_NOTES);
