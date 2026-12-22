import type { SubtopicNote } from "@/app/notes/_types";
import { MT_MA_PR_THEORETICAL_NOTE } from "./theoretical";
import { MT_MA_PR_SURE_NOTE } from "./sure-impossible";
import { MT_MA_PR_CARDS_NOTE } from "./cards-dice-coins";
import { MT_MA_PR_COLLECTION_NOTE } from "./collection";

export { MT_MA_PR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-maths/probability/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mtm-pr-` here and `mtmpr-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_MA_PR_NOTES: Record<string, SubtopicNote> = {
  "mtm-pr-theoretical": MT_MA_PR_THEORETICAL_NOTE,
  "mtm-pr-sure-impossible": MT_MA_PR_SURE_NOTE,
  "mtm-pr-cards-dice-coins": MT_MA_PR_CARDS_NOTE,
  "mtm-pr-collection": MT_MA_PR_COLLECTION_NOTE,
};

export const MT_MA_PR_SLUGS = Object.keys(MT_MA_PR_NOTES);
