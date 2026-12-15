import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_MA_PR_CONDITIONAL_NOTE } from "./conditional";
import { CUET_MA_PR_RANDOM_NOTE } from "./random";

export { CUET_MA_PR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-maths/probability/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetm-pr-` here and `cuetmpr-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/mathematics/probability.ts). Order matches `subtopicOrder`.
 */
export const CUET_MA_PR_NOTES: Record<string, SubtopicNote> = {
  "cuetm-pr-conditional": CUET_MA_PR_CONDITIONAL_NOTE,
  "cuetm-pr-random": CUET_MA_PR_RANDOM_NOTE,
};

export const CUET_MA_PR_SLUGS = Object.keys(CUET_MA_PR_NOTES);
