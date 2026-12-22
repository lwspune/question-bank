import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SS_DV_FUNCTIONS_NOTE } from "./functions";
import { BT_SS_DV_TYPES_NOTE } from "./types";
import { BT_SS_DV_CRITERIA_NOTE } from "./criteria";
import { BT_SS_DV_SUSTAINABILITY_NOTE } from "./sustainability";
import { BT_SS_DV_INFRASTRUCTURE_NOTE } from "./infrastructure";

export { BT_SS_DV_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-social-science/development/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btx-dv-` here and `btxdv-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SS_DV_NOTES: Record<string, SubtopicNote> = {
  "btx-dv-functions": BT_SS_DV_FUNCTIONS_NOTE,
  "btx-dv-types": BT_SS_DV_TYPES_NOTE,
  "btx-dv-criteria": BT_SS_DV_CRITERIA_NOTE,
  "btx-dv-sustainability": BT_SS_DV_SUSTAINABILITY_NOTE,
  "btx-dv-infrastructure": BT_SS_DV_INFRASTRUCTURE_NOTE,
};

export const BT_SS_DV_SLUGS = Object.keys(BT_SS_DV_NOTES);
