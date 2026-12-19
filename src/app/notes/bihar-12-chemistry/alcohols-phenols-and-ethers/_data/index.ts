import type { SubtopicNote } from "@/app/notes/_types";
import { BH_CH_AP_CLASSIFICATION_NOTE } from "./classification";
import { BH_CH_AP_NOMENCLATURE_NOTE } from "./nomenclature";
import { BH_CH_AP_ALCOHOLS_NOTE } from "./alcohols";
import { BH_CH_AP_COMMERCIAL_NOTE } from "./commercial";
import { BH_CH_AP_ETHERS_NOTE } from "./ethers";

export { BH_CH_AP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-chemistry/alcohols-phenols-and-ethers/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhc-ap-` here and `bhcap-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_CH_AP_NOTES: Record<string, SubtopicNote> = {
  "bhc-ap-classification": BH_CH_AP_CLASSIFICATION_NOTE,
  "bhc-ap-nomenclature": BH_CH_AP_NOMENCLATURE_NOTE,
  "bhc-ap-alcohols": BH_CH_AP_ALCOHOLS_NOTE,
  "bhc-ap-commercial": BH_CH_AP_COMMERCIAL_NOTE,
  "bhc-ap-ethers": BH_CH_AP_ETHERS_NOTE,
};

export const BH_CH_AP_SLUGS = Object.keys(BH_CH_AP_NOTES);
