import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_CH_CK_RATE_NOTE } from "./rate";
import { CUET_CH_CK_INTEGRATED_NOTE } from "./integrated";

export { CUET_CH_CK_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-chemistry/chemical-kinetics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetc-ck-` here and `cuetcck-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/chemistry/chemical-kinetics.ts). Order matches `subtopicOrder`.
 */
export const CUET_CH_CK_NOTES: Record<string, SubtopicNote> = {
  "cuetc-ck-rate": CUET_CH_CK_RATE_NOTE,
  "cuetc-ck-integrated": CUET_CH_CK_INTEGRATED_NOTE,
};

export const CUET_CH_CK_SLUGS = Object.keys(CUET_CH_CK_NOTES);
