import type { SubtopicNote } from "@/app/notes/_types";
import { RT_MA_PR_COINS_NOTE } from "./coins-dice-cards";
import { RT_MA_PR_SURE_NOTE } from "./sure-impossible";
import { RT_MA_PR_COLLECTION_NOTE } from "./collection";

export { RT_MA_PR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-maths/probability/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rtm-pr-` here and `rtmpr-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_MA_PR_NOTES: Record<string, SubtopicNote> = {
  "rtm-pr-coins-dice-cards": RT_MA_PR_COINS_NOTE,
  "rtm-pr-sure-impossible": RT_MA_PR_SURE_NOTE,
  "rtm-pr-collection": RT_MA_PR_COLLECTION_NOTE,
};

export const RT_MA_PR_SLUGS = Object.keys(RT_MA_PR_NOTES);
