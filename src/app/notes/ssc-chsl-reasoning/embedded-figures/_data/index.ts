import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_REF_HIDDEN_NOTE } from "./hidden";

export { CHSL_EMBEDDED_FIGURES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-reasoning/embedded-figures/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-ref-` here and `chslref-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/embedded-figures.ts). Order matches `subtopicOrder`.
 */
export const CHSL_EMBEDDED_FIGURES_NOTES: Record<string, SubtopicNote> = {
  "chsl-ref-hidden": CHSL_REF_HIDDEN_NOTE,
};

export const CHSL_EMBEDDED_FIGURES_SLUGS = Object.keys(CHSL_EMBEDDED_FIGURES_NOTES);
