import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_AE_EXPRESSIONS_NOTE } from "./expressions";

export { RMS9_ALGEBRA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-maths/algebraic-expressions-and-identities/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-ae-` here and `rms9ae-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/algebraic-expressions-and-identities.ts). Order matches `subtopicOrder`.
 */
export const RMS9_ALGEBRA_NOTES: Record<string, SubtopicNote> = {
  "rms9-ae-expressions": RMS9_AE_EXPRESSIONS_NOTE,
};

export const RMS9_ALGEBRA_SLUGS = Object.keys(RMS9_ALGEBRA_NOTES);
