import type { SubtopicNote } from "@/app/notes/_types";
import { MT_MA_RN_FTA_NOTE } from "./fta";
import { MT_MA_RN_HCF_LCM_NOTE } from "./hcf-lcm";
import { MT_MA_RN_IRRATIONAL_NOTE } from "./irrational";

export { MT_MA_RN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-maths/real-numbers/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mtm-rn-` here and `mtmrn-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_MA_RN_NOTES: Record<string, SubtopicNote> = {
  "mtm-rn-fta": MT_MA_RN_FTA_NOTE,
  "mtm-rn-hcf-lcm": MT_MA_RN_HCF_LCM_NOTE,
  "mtm-rn-irrational": MT_MA_RN_IRRATIONAL_NOTE,
};

export const MT_MA_RN_SLUGS = Object.keys(MT_MA_RN_NOTES);
