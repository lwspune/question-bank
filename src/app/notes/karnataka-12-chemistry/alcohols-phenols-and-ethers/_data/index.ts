import type { SubtopicNote } from "@/app/notes/_types";
import { KA_CH_AP_CLASSIFICATION_NOTE } from "./classification";
import { KA_CH_AP_ALCOHOLS_NOTE } from "./alcohols";
import { KA_CH_AP_COMMERCIAL_NOTE } from "./commercial";
import { KA_CH_AP_ETHERS_NOTE } from "./ethers";

export { KA_CH_AP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-chemistry/alcohols-phenols-and-ethers/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kac-ap-` here and `kacap-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_CH_AP_NOTES: Record<string, SubtopicNote> = {
  "kac-ap-classification": KA_CH_AP_CLASSIFICATION_NOTE,
  "kac-ap-alcohols": KA_CH_AP_ALCOHOLS_NOTE,
  "kac-ap-commercial": KA_CH_AP_COMMERCIAL_NOTE,
  "kac-ap-ethers": KA_CH_AP_ETHERS_NOTE,
};

export const KA_CH_AP_SLUGS = Object.keys(KA_CH_AP_NOTES);
