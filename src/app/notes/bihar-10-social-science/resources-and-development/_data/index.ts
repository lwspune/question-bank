import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SS_RD_DEVELOPMENT_NOTE } from "./development";
import { BT_SS_RD_PLANNING_NOTE } from "./planning";
import { BT_SS_RD_DEGRADATION_NOTE } from "./degradation";
import { BT_SS_RD_SOIL_NOTE } from "./soil";

export { BT_SS_RD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-social-science/resources-and-development/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btx-rd-` here and `btxrd-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SS_RD_NOTES: Record<string, SubtopicNote> = {
  "btx-rd-development": BT_SS_RD_DEVELOPMENT_NOTE,
  "btx-rd-planning": BT_SS_RD_PLANNING_NOTE,
  "btx-rd-degradation": BT_SS_RD_DEGRADATION_NOTE,
  "btx-rd-soil": BT_SS_RD_SOIL_NOTE,
};

export const BT_SS_RD_SLUGS = Object.keys(BT_SS_RD_NOTES);
