import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SS_OD_ASSESS_NOTE } from "./assess";
import { BT_SS_OD_ACCOUNTABLE_NOTE } from "./accountable";

export { BT_SS_OD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-social-science/outcomes-of-democracy/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btx-od-` here and `btxod-` on concept slugs.
 *
 * 2 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SS_OD_NOTES: Record<string, SubtopicNote> = {
  "btx-od-assess": BT_SS_OD_ASSESS_NOTE,
  "btx-od-accountable": BT_SS_OD_ACCOUNTABLE_NOTE,
};

export const BT_SS_OD_SLUGS = Object.keys(BT_SS_OD_NOTES);
