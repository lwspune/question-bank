import type { SubtopicNote } from "@/app/notes/_types";
import { UT_MA_PR_THEORETICAL_NOTE } from "./theoretical";
import { UT_MA_PR_SURE_NOTE } from "./sure-impossible";
import { UT_MA_PR_CARDS_NOTE } from "./cards-dice-coins";
import { UT_MA_PR_COLLECTION_NOTE } from "./collection";

export { UT_MA_PR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-10-maths/probability/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `utm-pr-` here and `utmpr-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UT_MA_PR_NOTES: Record<string, SubtopicNote> = {
  "utm-pr-theoretical": UT_MA_PR_THEORETICAL_NOTE,
  "utm-pr-sure-impossible": UT_MA_PR_SURE_NOTE,
  "utm-pr-cards-dice-coins": UT_MA_PR_CARDS_NOTE,
  "utm-pr-collection": UT_MA_PR_COLLECTION_NOTE,
};

export const UT_MA_PR_SLUGS = Object.keys(UT_MA_PR_NOTES);
