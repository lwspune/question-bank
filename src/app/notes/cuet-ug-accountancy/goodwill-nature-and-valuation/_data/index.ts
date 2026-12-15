import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_AC_GW_AVERAGE_NOTE } from "./average";
import { CUET_AC_GW_SUPER_NOTE } from "./super";

export { CUET_AC_GW_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-accountancy/goodwill-nature-and-valuation/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cueta-gw-` here and `cuetagw-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/accountancy/goodwill-nature-and-valuation.ts). Order matches `subtopicOrder`.
 */
export const CUET_AC_GW_NOTES: Record<string, SubtopicNote> = {
  "cueta-gw-average": CUET_AC_GW_AVERAGE_NOTE,
  "cueta-gw-super": CUET_AC_GW_SUPER_NOTE,
};

export const CUET_AC_GW_SLUGS = Object.keys(CUET_AC_GW_NOTES);
