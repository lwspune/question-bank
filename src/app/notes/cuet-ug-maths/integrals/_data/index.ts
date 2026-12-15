import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_MA_IN_INDEFINITE_NOTE } from "./indefinite";
import { CUET_MA_IN_DEFINITE_NOTE } from "./definite";

export { CUET_MA_IN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-maths/integrals/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetm-in-` here and `cuetmin-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/mathematics/integrals.ts). Order matches `subtopicOrder`.
 */
export const CUET_MA_IN_NOTES: Record<string, SubtopicNote> = {
  "cuetm-in-indefinite": CUET_MA_IN_INDEFINITE_NOTE,
  "cuetm-in-definite": CUET_MA_IN_DEFINITE_NOTE,
};

export const CUET_MA_IN_SLUGS = Object.keys(CUET_MA_IN_NOTES);
