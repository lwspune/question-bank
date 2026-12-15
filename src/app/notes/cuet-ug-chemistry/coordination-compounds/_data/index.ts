import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_CH_CC_NAMING_NOTE } from "./naming";
import { CUET_CH_CC_BONDING_NOTE } from "./bonding";

export { CUET_CH_CC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-chemistry/coordination-compounds/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetc-cc-` here and `cuetccc-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/chemistry/coordination-compounds.ts). Order matches `subtopicOrder`.
 */
export const CUET_CH_CC_NOTES: Record<string, SubtopicNote> = {
  "cuetc-cc-naming": CUET_CH_CC_NAMING_NOTE,
  "cuetc-cc-bonding": CUET_CH_CC_BONDING_NOTE,
};

export const CUET_CH_CC_SLUGS = Object.keys(CUET_CH_CC_NOTES);
