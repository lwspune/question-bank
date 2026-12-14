import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCG_QA_ALGEBRA_NOTE } from "./algebra";
import { MPSCG_QA_MENSURATION_NOTE } from "./mensuration";
import { MPSCG_QA_WORD_NOTE } from "./word";

export { MPSCG_QUANTITATIVE_APTITUDE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-group-b-c-reasoning/quantitative-aptitude/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscg-qa-` here and `mpscgqa-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/gbc/quantitative-aptitude.ts). Order matches `subtopicOrder`.
 */
export const MPSCG_QUANTITATIVE_APTITUDE_NOTES: Record<string, SubtopicNote> = {
  "mpscg-qa-algebra": MPSCG_QA_ALGEBRA_NOTE,
  "mpscg-qa-mensuration": MPSCG_QA_MENSURATION_NOTE,
  "mpscg-qa-word": MPSCG_QA_WORD_NOTE,
};

export const MPSCG_QUANTITATIVE_APTITUDE_SLUGS = Object.keys(MPSCG_QUANTITATIVE_APTITUDE_NOTES);
