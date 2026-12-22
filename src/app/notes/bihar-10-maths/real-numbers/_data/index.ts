import type { SubtopicNote } from "@/app/notes/_types";
import { BT_MA_RN_EUCLID_NOTE } from "./euclid";
import { BT_MA_RN_FTA_NOTE } from "./fta";
import { BT_MA_RN_HCF_LCM_NOTE } from "./hcf-lcm";
import { BT_MA_RN_IRRATIONAL_NOTE } from "./irrational";
import { BT_MA_RN_DECIMAL_NOTE } from "./decimal";

export { BT_MA_RN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-maths/real-numbers/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btm-rn-` here and `btmrn-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_MA_RN_NOTES: Record<string, SubtopicNote> = {
  "btm-rn-euclid": BT_MA_RN_EUCLID_NOTE,
  "btm-rn-fta": BT_MA_RN_FTA_NOTE,
  "btm-rn-hcf-lcm": BT_MA_RN_HCF_LCM_NOTE,
  "btm-rn-irrational": BT_MA_RN_IRRATIONAL_NOTE,
  "btm-rn-decimal": BT_MA_RN_DECIMAL_NOTE,
};

export const BT_MA_RN_SLUGS = Object.keys(BT_MA_RN_NOTES);
