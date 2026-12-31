import type { SubtopicNote } from "@/app/notes/_types";
import { BITM_AD_RATES_NOTE } from "./rates";
import { BITM_AD_EXTREMA_NOTE } from "./extrema";

export { BITM_AD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-maths/application-of-derivatives/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitm-ad-` here, `bitmad-` on concepts.
 */
export const BITM_AD_NOTES: Record<string, SubtopicNote> = {
  "bitm-ad-rates": BITM_AD_RATES_NOTE,
  "bitm-ad-extrema": BITM_AD_EXTREMA_NOTE,
};

export const BITM_AD_SLUGS = Object.keys(BITM_AD_NOTES);
