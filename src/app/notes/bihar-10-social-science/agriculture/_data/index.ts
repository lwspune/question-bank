import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SS_AG_FARMING_NOTE } from "./farming";
import { BT_SS_AG_SEASONS_NOTE } from "./seasons";
import { BT_SS_AG_CROPS_NOTE } from "./crops";
import { BT_SS_AG_REFORMS_NOTE } from "./reforms";
import { BT_SS_AG_ECONOMY_NOTE } from "./economy";

export { BT_SS_AG_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-social-science/agriculture/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btx-ag-` here and `btxag-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SS_AG_NOTES: Record<string, SubtopicNote> = {
  "btx-ag-farming": BT_SS_AG_FARMING_NOTE,
  "btx-ag-seasons": BT_SS_AG_SEASONS_NOTE,
  "btx-ag-crops": BT_SS_AG_CROPS_NOTE,
  "btx-ag-reforms": BT_SS_AG_REFORMS_NOTE,
  "btx-ag-economy": BT_SS_AG_ECONOMY_NOTE,
};

export const BT_SS_AG_SLUGS = Object.keys(BT_SS_AG_NOTES);
