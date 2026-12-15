import type { SubtopicNote } from "@/app/notes/_types";
import { CT_MA_RN_FUNDAMENTAL_THEOREM_NOTE } from "./fundamental-theorem";
import { CT_MA_RN_HCF_LCM_NOTE } from "./hcf-lcm";
import { CT_MA_RN_IRRATIONAL_NOTE } from "./irrational";

export { CT_MA_RN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-maths/real-numbers/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ctm-rn-` here and `ctmrn-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_MA_RN_NOTES: Record<string, SubtopicNote> = {
  "ctm-rn-fundamental-theorem": CT_MA_RN_FUNDAMENTAL_THEOREM_NOTE,
  "ctm-rn-hcf-lcm": CT_MA_RN_HCF_LCM_NOTE,
  "ctm-rn-irrational": CT_MA_RN_IRRATIONAL_NOTE,
};

export const CT_MA_RN_SLUGS = Object.keys(CT_MA_RN_NOTES);
