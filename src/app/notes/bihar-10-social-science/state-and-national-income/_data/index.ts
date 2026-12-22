import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SS_SN_MEASURE_NOTE } from "./measure";
import { BT_SS_SN_PERCAPITA_NOTE } from "./percapita";

export { BT_SS_SN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-social-science/state-and-national-income/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btx-sn-` here and `btxsn-` on concept slugs.
 *
 * 2 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SS_SN_NOTES: Record<string, SubtopicNote> = {
  "btx-sn-measure": BT_SS_SN_MEASURE_NOTE,
  "btx-sn-percapita": BT_SS_SN_PERCAPITA_NOTE,
};

export const BT_SS_SN_SLUGS = Object.keys(BT_SS_SN_NOTES);
