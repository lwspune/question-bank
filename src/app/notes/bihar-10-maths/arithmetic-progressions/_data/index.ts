import type { SubtopicNote } from "@/app/notes/_types";
import { BT_MA_AP_BASICS_NOTE } from "./basics";
import { BT_MA_AP_NTH_NOTE } from "./nth";
import { BT_MA_AP_SUM_NOTE } from "./sum";
import { BT_MA_AP_HARDER_NOTE } from "./harder";

export { BT_MA_AP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-maths/arithmetic-progressions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btm-ap-` here and `btmap-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_MA_AP_NOTES: Record<string, SubtopicNote> = {
  "btm-ap-basics": BT_MA_AP_BASICS_NOTE,
  "btm-ap-nth": BT_MA_AP_NTH_NOTE,
  "btm-ap-sum": BT_MA_AP_SUM_NOTE,
  "btm-ap-harder": BT_MA_AP_HARDER_NOTE,
};

export const BT_MA_AP_SLUGS = Object.keys(BT_MA_AP_NOTES);
