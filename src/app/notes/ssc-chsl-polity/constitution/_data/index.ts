import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_PCO_MAKING_NOTE } from "./making";
import { CHSL_PCO_AMENDMENTS_NOTE } from "./amendments";

export { CHSL_CONSTITUTION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-polity/constitution/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-pco-` here and `chslpco-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/constitution.ts). Order matches `subtopicOrder`.
 */
export const CHSL_CONSTITUTION_NOTES: Record<string, SubtopicNote> = {
  "chsl-pco-making": CHSL_PCO_MAKING_NOTE,
  "chsl-pco-amendments": CHSL_PCO_AMENDMENTS_NOTE,
};

export const CHSL_CONSTITUTION_SLUGS = Object.keys(CHSL_CONSTITUTION_NOTES);
