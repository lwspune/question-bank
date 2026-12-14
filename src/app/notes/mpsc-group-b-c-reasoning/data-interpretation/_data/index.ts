import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCG_DI_CHARTS_NOTE } from "./charts";

export { MPSCG_DATA_INTERPRETATION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-group-b-c-reasoning/data-interpretation/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscg-di-` here and `mpscgdi-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/gbc/data-interpretation.ts). Order matches `subtopicOrder`.
 */
export const MPSCG_DATA_INTERPRETATION_NOTES: Record<string, SubtopicNote> = {
  "mpscg-di-charts": MPSCG_DI_CHARTS_NOTE,
};

export const MPSCG_DATA_INTERPRETATION_SLUGS = Object.keys(MPSCG_DATA_INTERPRETATION_NOTES);
