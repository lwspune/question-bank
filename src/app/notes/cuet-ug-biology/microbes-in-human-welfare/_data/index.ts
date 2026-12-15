import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_BI_MH_INDUSTRY_NOTE } from "./industry";
import { CUET_BI_MH_FARMING_NOTE } from "./farming";

export { CUET_BI_MH_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-biology/microbes-in-human-welfare/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetb-mh-` here and `cuetbmh-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/biology/microbes-in-human-welfare.ts). Order matches `subtopicOrder`.
 */
export const CUET_BI_MH_NOTES: Record<string, SubtopicNote> = {
  "cuetb-mh-industry": CUET_BI_MH_INDUSTRY_NOTE,
  "cuetb-mh-farming": CUET_BI_MH_FARMING_NOTE,
};

export const CUET_BI_MH_SLUGS = Object.keys(CUET_BI_MH_NOTES);
