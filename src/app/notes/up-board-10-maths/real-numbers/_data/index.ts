import type { SubtopicNote } from "@/app/notes/_types";
import { UT_MA_RN_FTA_NOTE } from "./fta";
import { UT_MA_RN_HCF_LCM_NOTE } from "./hcf-lcm";
import { UT_MA_RN_IRRATIONAL_NOTE } from "./irrational";

export { UT_MA_RN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-10-maths/real-numbers/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `utm-rn-` here and `utmrn-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UT_MA_RN_NOTES: Record<string, SubtopicNote> = {
  "utm-rn-fta": UT_MA_RN_FTA_NOTE,
  "utm-rn-hcf-lcm": UT_MA_RN_HCF_LCM_NOTE,
  "utm-rn-irrational": UT_MA_RN_IRRATIONAL_NOTE,
};

export const UT_MA_RN_SLUGS = Object.keys(UT_MA_RN_NOTES);
