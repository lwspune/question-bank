import type { SubtopicNote } from "@/app/notes/_types";
import { RT_MA_RN_FTA_NOTE } from "./fta";
import { RT_MA_RN_HCF_NOTE } from "./hcf-lcm";
import { RT_MA_RN_IRRATIONAL_NOTE } from "./irrational";
import { RT_MA_RN_DECIMAL_NOTE } from "./decimal";

export { RT_MA_RN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-maths/real-numbers/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rtm-rn-` here and `rtmrn-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_MA_RN_NOTES: Record<string, SubtopicNote> = {
  "rtm-rn-fta": RT_MA_RN_FTA_NOTE,
  "rtm-rn-hcf-lcm": RT_MA_RN_HCF_NOTE,
  "rtm-rn-irrational": RT_MA_RN_IRRATIONAL_NOTE,
  "rtm-rn-decimal": RT_MA_RN_DECIMAL_NOTE,
};

export const RT_MA_RN_SLUGS = Object.keys(RT_MA_RN_NOTES);
