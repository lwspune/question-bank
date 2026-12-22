import type { SubtopicNote } from "@/app/notes/_types";
import { KT_MA_RN_EUCLID_NOTE } from "./euclid";
import { KT_MA_RN_FTA_NOTE } from "./fta";
import { KT_MA_RN_HCF_LCM_NOTE } from "./hcf-lcm";
import { KT_MA_RN_IRRATIONAL_NOTE } from "./irrational";
import { KT_MA_RN_DECIMAL_NOTE } from "./decimal";

export { KT_MA_RN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-maths/real-numbers/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ktm-rn-` here and `ktmrn-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_MA_RN_NOTES: Record<string, SubtopicNote> = {
  "ktm-rn-euclid": KT_MA_RN_EUCLID_NOTE,
  "ktm-rn-fta": KT_MA_RN_FTA_NOTE,
  "ktm-rn-hcf-lcm": KT_MA_RN_HCF_LCM_NOTE,
  "ktm-rn-irrational": KT_MA_RN_IRRATIONAL_NOTE,
  "ktm-rn-decimal": KT_MA_RN_DECIMAL_NOTE,
};

export const KT_MA_RN_SLUGS = Object.keys(KT_MA_RN_NOTES);
