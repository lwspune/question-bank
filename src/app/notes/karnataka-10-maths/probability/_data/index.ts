import type { SubtopicNote } from "@/app/notes/_types";
import { KT_MA_PR_SURE_NOTE } from "./sure";
import { KT_MA_PR_CARDS_NOTE } from "./cards";
import { KT_MA_PR_COLLECTION_NOTE } from "./collection";

export { KT_MA_PR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-maths/probability/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ktm-pr-` here and `ktmpr-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_MA_PR_NOTES: Record<string, SubtopicNote> = {
  "ktm-pr-sure": KT_MA_PR_SURE_NOTE,
  "ktm-pr-cards": KT_MA_PR_CARDS_NOTE,
  "ktm-pr-collection": KT_MA_PR_COLLECTION_NOTE,
};

export const KT_MA_PR_SLUGS = Object.keys(KT_MA_PR_NOTES);
