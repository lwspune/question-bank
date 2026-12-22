import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SS_WR_SCARCITY_NOTE } from "./scarcity";
import { BT_SS_WR_PROJECTS_NOTE } from "./projects";
import { BT_SS_WR_OPPOSITION_NOTE } from "./opposition";
import { BT_SS_WR_HARVESTING_NOTE } from "./harvesting";

export { BT_SS_WR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-social-science/water-resources/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btx-wr-` here and `btxwr-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SS_WR_NOTES: Record<string, SubtopicNote> = {
  "btx-wr-scarcity": BT_SS_WR_SCARCITY_NOTE,
  "btx-wr-projects": BT_SS_WR_PROJECTS_NOTE,
  "btx-wr-opposition": BT_SS_WR_OPPOSITION_NOTE,
  "btx-wr-harvesting": BT_SS_WR_HARVESTING_NOTE,
};

export const BT_SS_WR_SLUGS = Object.keys(BT_SS_WR_NOTES);
