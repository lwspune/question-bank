import type { SubtopicNote } from "@/app/notes/_types";
import { MP_CH_AP_NOMENCLATURE_NOTE } from "./nomenclature";
import { MP_CH_AP_ALCOHOLS_NOTE } from "./alcohols";
import { MP_CH_AP_ETHERS_NOTE } from "./ethers";

export { MP_CH_AP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-chemistry/alcohols-phenols-and-ethers/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpc-ap-` here and `mpcap-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_CH_AP_NOTES: Record<string, SubtopicNote> = {
  "mpc-ap-nomenclature": MP_CH_AP_NOMENCLATURE_NOTE,
  "mpc-ap-alcohols": MP_CH_AP_ALCOHOLS_NOTE,
  "mpc-ap-ethers": MP_CH_AP_ETHERS_NOTE,
};

export const MP_CH_AP_SLUGS = Object.keys(MP_CH_AP_NOTES);
