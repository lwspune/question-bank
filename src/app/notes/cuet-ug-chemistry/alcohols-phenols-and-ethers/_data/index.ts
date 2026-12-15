import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_CH_AP_ALCOHOLS_NOTE } from "./alcohols";
import { CUET_CH_AP_PHENOLS_NOTE } from "./phenols";
import { CUET_CH_AP_ETHERS_NOTE } from "./ethers";

export { CUET_CH_AP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-chemistry/alcohols-phenols-and-ethers/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetc-ap-` here and `cuetcap-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/chemistry/alcohols-phenols-and-ethers.ts). Order matches `subtopicOrder`.
 */
export const CUET_CH_AP_NOTES: Record<string, SubtopicNote> = {
  "cuetc-ap-alcohols": CUET_CH_AP_ALCOHOLS_NOTE,
  "cuetc-ap-phenols": CUET_CH_AP_PHENOLS_NOTE,
  "cuetc-ap-ethers": CUET_CH_AP_ETHERS_NOTE,
};

export const CUET_CH_AP_SLUGS = Object.keys(CUET_CH_AP_NOTES);
