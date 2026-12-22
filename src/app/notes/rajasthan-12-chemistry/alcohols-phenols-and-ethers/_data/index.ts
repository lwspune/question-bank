import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_CH_AP_CLASSIFICATION_NOTE } from "./classification";
import { RJ_CH_AP_NOMENCLATURE_NOTE } from "./nomenclature";
import { RJ_CH_AP_ALCOHOLS_NOTE } from "./alcohols";
import { RJ_CH_AP_COMMERCIAL_NOTE } from "./commercial";
import { RJ_CH_AP_ETHERS_NOTE } from "./ethers";

export { RJ_CH_AP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-chemistry/alcohols-phenols-and-ethers/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjc-ap-` here and `rjcap-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_CH_AP_NOTES: Record<string, SubtopicNote> = {
  "rjc-ap-classification": RJ_CH_AP_CLASSIFICATION_NOTE,
  "rjc-ap-nomenclature": RJ_CH_AP_NOMENCLATURE_NOTE,
  "rjc-ap-alcohols": RJ_CH_AP_ALCOHOLS_NOTE,
  "rjc-ap-commercial": RJ_CH_AP_COMMERCIAL_NOTE,
  "rjc-ap-ethers": RJ_CH_AP_ETHERS_NOTE,
};

export const RJ_CH_AP_SLUGS = Object.keys(RJ_CH_AP_NOTES);
