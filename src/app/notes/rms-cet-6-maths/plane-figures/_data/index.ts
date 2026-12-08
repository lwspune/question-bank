import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_PF_SHAPES_NOTE } from "./shapes";

export { RMS6_FIGURES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-maths/plane-figures/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-pf-` here and `rms6pf-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/plane-figures.ts). Order matches `subtopicOrder`.
 */
export const RMS6_FIGURES_NOTES: Record<string, SubtopicNote> = {
  "rms6-pf-shapes": RMS6_PF_SHAPES_NOTE,
};

export const RMS6_FIGURES_SLUGS = Object.keys(RMS6_FIGURES_NOTES);
