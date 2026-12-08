import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_BA_EXPRESSIONS_NOTE } from "./expressions";
import { RMS6_BA_EQUATIONS_NOTE } from "./equations";

export { RMS6_ALGEBRA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-maths/basic-algebra/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-ba-` here and `rms6ba-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/basic-algebra.ts). Order matches `subtopicOrder`.
 */
export const RMS6_ALGEBRA_NOTES: Record<string, SubtopicNote> = {
  "rms6-ba-expressions": RMS6_BA_EXPRESSIONS_NOTE,
  "rms6-ba-equations": RMS6_BA_EQUATIONS_NOTE,
};

export const RMS6_ALGEBRA_SLUGS = Object.keys(RMS6_ALGEBRA_NOTES);
