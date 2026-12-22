import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SS_GB_FARMING_NOTE } from "./farming";
import { BT_SS_GB_RIVERS_NOTE } from "./rivers";
import { BT_SS_GB_WILDLIFE_NOTE } from "./wildlife";
import { BT_SS_GB_POWER_NOTE } from "./power";
import { BT_SS_GB_TRANSPORT_NOTE } from "./transport";
import { BT_SS_GB_POPULATION_NOTE } from "./population";

export { BT_SS_GB_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-social-science/geography-of-bihar/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btx-gb-` here and `btxgb-` on concept slugs.
 *
 * 6 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SS_GB_NOTES: Record<string, SubtopicNote> = {
  "btx-gb-farming": BT_SS_GB_FARMING_NOTE,
  "btx-gb-rivers": BT_SS_GB_RIVERS_NOTE,
  "btx-gb-wildlife": BT_SS_GB_WILDLIFE_NOTE,
  "btx-gb-power": BT_SS_GB_POWER_NOTE,
  "btx-gb-transport": BT_SS_GB_TRANSPORT_NOTE,
  "btx-gb-population": BT_SS_GB_POPULATION_NOTE,
};

export const BT_SS_GB_SLUGS = Object.keys(BT_SS_GB_NOTES);
