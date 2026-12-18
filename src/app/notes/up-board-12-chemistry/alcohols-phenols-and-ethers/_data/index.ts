import type { SubtopicNote } from "@/app/notes/_types";
import { UP_CH_AP_CLASSIFICATION_NOTE } from "./classification";
import { UP_CH_AP_NOMENCLATURE_NOTE } from "./nomenclature";
import { UP_CH_AP_ALCOHOLS_NOTE } from "./alcohols";
import { UP_CH_AP_COMMERCIAL_NOTE } from "./commercial";
import { UP_CH_AP_ETHERS_NOTE } from "./ethers";

export { UP_CH_AP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-chemistry/alcohols-phenols-and-ethers/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upc-ap-` here and `upcap-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_CH_AP_NOTES: Record<string, SubtopicNote> = {
  "upc-ap-classification": UP_CH_AP_CLASSIFICATION_NOTE,
  "upc-ap-nomenclature": UP_CH_AP_NOMENCLATURE_NOTE,
  "upc-ap-alcohols": UP_CH_AP_ALCOHOLS_NOTE,
  "upc-ap-commercial": UP_CH_AP_COMMERCIAL_NOTE,
  "upc-ap-ethers": UP_CH_AP_ETHERS_NOTE,
};

export const UP_CH_AP_SLUGS = Object.keys(UP_CH_AP_NOTES);
