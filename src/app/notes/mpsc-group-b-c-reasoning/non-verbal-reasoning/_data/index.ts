import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCG_NV_SERIES_NOTE } from "./series";
import { MPSCG_NV_FOLDING_NOTE } from "./folding";
import { MPSCG_NV_COUNTING_NOTE } from "./counting";

export { MPSCG_NON_VERBAL_REASONING_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-group-b-c-reasoning/non-verbal-reasoning/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscg-nv-` here and `mpscgnv-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/gbc/non-verbal-reasoning.ts). Order matches `subtopicOrder`.
 */
export const MPSCG_NON_VERBAL_REASONING_NOTES: Record<string, SubtopicNote> = {
  "mpscg-nv-series": MPSCG_NV_SERIES_NOTE,
  "mpscg-nv-folding": MPSCG_NV_FOLDING_NOTE,
  "mpscg-nv-counting": MPSCG_NV_COUNTING_NOTE,
};

export const MPSCG_NON_VERBAL_REASONING_SLUGS = Object.keys(MPSCG_NON_VERBAL_REASONING_NOTES);
