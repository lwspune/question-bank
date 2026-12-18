import type { SubtopicNote } from "@/app/notes/_types";
import { UT_MA_AP_COMMON_DIFFERENCE_NOTE } from "./common-difference";
import { UT_MA_AP_NTH_TERM_NOTE } from "./nth-term";
import { UT_MA_AP_SUM_NOTE } from "./sum";

export { UT_MA_AP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-10-maths/arithmetic-progressions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `utm-ap-` here and `utmap-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UT_MA_AP_NOTES: Record<string, SubtopicNote> = {
  "utm-ap-common-difference": UT_MA_AP_COMMON_DIFFERENCE_NOTE,
  "utm-ap-nth-term": UT_MA_AP_NTH_TERM_NOTE,
  "utm-ap-sum": UT_MA_AP_SUM_NOTE,
};

export const UT_MA_AP_SLUGS = Object.keys(UT_MA_AP_NOTES);
