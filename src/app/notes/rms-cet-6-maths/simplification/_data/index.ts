import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_SI_BODMAS_NOTE } from "./bodmas";
import { RMS6_SI_SHORTCUTS_NOTE } from "./shortcuts";

export { RMS6_SIMPLIFICATION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-maths/simplification/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-si-` here and `rms6si-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/simplification.ts). Order matches `subtopicOrder`.
 */
export const RMS6_SIMPLIFICATION_NOTES: Record<string, SubtopicNote> = {
  "rms6-si-bodmas": RMS6_SI_BODMAS_NOTE,
  "rms6-si-shortcuts": RMS6_SI_SHORTCUTS_NOTE,
};

export const RMS6_SIMPLIFICATION_SLUGS = Object.keys(RMS6_SIMPLIFICATION_NOTES);
