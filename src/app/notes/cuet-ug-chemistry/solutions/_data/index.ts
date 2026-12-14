import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_CH_SO_MIXTURES_NOTE } from "./mixtures";
import { CUET_CH_SO_COLLIGATIVE_NOTE } from "./colligative";

export { CUET_CH_SO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-chemistry/solutions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetc-so-` here and `cuetcso-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/chemistry/solutions.ts). Order matches `subtopicOrder`.
 */
export const CUET_CH_SO_NOTES: Record<string, SubtopicNote> = {
  "cuetc-so-mixtures": CUET_CH_SO_MIXTURES_NOTE,
  "cuetc-so-colligative": CUET_CH_SO_COLLIGATIVE_NOTE,
};

export const CUET_CH_SO_SLUGS = Object.keys(CUET_CH_SO_NOTES);
