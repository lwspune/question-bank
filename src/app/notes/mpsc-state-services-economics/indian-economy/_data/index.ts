import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_IE_POVERTY_NOTE } from "./poverty";
import { MPSCS_IE_DEMOGRAPHY_NOTE } from "./demography";
import { MPSCS_IE_INCOME_NOTE } from "./income";
import { MPSCS_IE_REFORMS_NOTE } from "./reforms";

export { MPSCS_INDIAN_ECONOMY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-economics/indian-economy/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-ie-` here and `mpscsie-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/indian-economy.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_INDIAN_ECONOMY_NOTES: Record<string, SubtopicNote> = {
  "mpscs-ie-poverty": MPSCS_IE_POVERTY_NOTE,
  "mpscs-ie-demography": MPSCS_IE_DEMOGRAPHY_NOTE,
  "mpscs-ie-income": MPSCS_IE_INCOME_NOTE,
  "mpscs-ie-reforms": MPSCS_IE_REFORMS_NOTE,
};

export const MPSCS_INDIAN_ECONOMY_SLUGS = Object.keys(MPSCS_INDIAN_ECONOMY_NOTES);
