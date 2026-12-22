import type { SubtopicNote } from "@/app/notes/_types";
import { MT_MA_AP_DIFFERENCE_NOTE } from "./difference";
import { MT_MA_AP_TERMS_NOTE } from "./terms";
import { MT_MA_AP_SUMS_NOTE } from "./sums";

export { MT_MA_AP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-maths/arithmetic-progressions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mtm-ap-` here and `mtmap-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_MA_AP_NOTES: Record<string, SubtopicNote> = {
  "mtm-ap-difference": MT_MA_AP_DIFFERENCE_NOTE,
  "mtm-ap-terms": MT_MA_AP_TERMS_NOTE,
  "mtm-ap-sums": MT_MA_AP_SUMS_NOTE,
};

export const MT_MA_AP_SLUGS = Object.keys(MT_MA_AP_NOTES);
