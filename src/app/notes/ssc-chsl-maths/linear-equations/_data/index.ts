import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_LE_EQUATIONS_NOTE } from "./equations";
import { CHSL_LE_AGES_NOTE } from "./ages";

export { CHSL_LINEAR_EQUATIONS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-maths/linear-equations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-le-` here and `chslle-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/linear-equations.ts). Order matches `subtopicOrder`.
 */
export const CHSL_LINEAR_EQUATIONS_NOTES: Record<string, SubtopicNote> = {
  "chsl-le-equations": CHSL_LE_EQUATIONS_NOTE,
  "chsl-le-ages": CHSL_LE_AGES_NOTE,
};

export const CHSL_LINEAR_EQUATIONS_SLUGS = Object.keys(CHSL_LINEAR_EQUATIONS_NOTES);
