import type { SubtopicNote } from "@/app/notes/_types";
import { BT_MA_PR_ELEMENTARY_NOTE } from "./elementary";
import { BT_MA_PR_CERTAIN_NOTE } from "./certain";
import { BT_MA_PR_DICE_NOTE } from "./dice";
import { BT_MA_PR_COLLECTION_NOTE } from "./collection";

export { BT_MA_PR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-maths/probability/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btm-pr-` here and `btmpr-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_MA_PR_NOTES: Record<string, SubtopicNote> = {
  "btm-pr-elementary": BT_MA_PR_ELEMENTARY_NOTE,
  "btm-pr-certain": BT_MA_PR_CERTAIN_NOTE,
  "btm-pr-dice": BT_MA_PR_DICE_NOTE,
  "btm-pr-collection": BT_MA_PR_COLLECTION_NOTE,
};

export const BT_MA_PR_SLUGS = Object.keys(BT_MA_PR_NOTES);
