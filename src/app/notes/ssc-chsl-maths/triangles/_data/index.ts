import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_TR_ANGLES_NOTE } from "./angles";
import { CHSL_TR_SIMILAR_NOTE } from "./similar";

export { CHSL_TRIANGLES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-maths/triangles/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-tr-` here and `chsltr-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/triangles.ts). Order matches `subtopicOrder`.
 */
export const CHSL_TRIANGLES_NOTES: Record<string, SubtopicNote> = {
  "chsl-tr-angles": CHSL_TR_ANGLES_NOTE,
  "chsl-tr-similar": CHSL_TR_SIMILAR_NOTE,
};

export const CHSL_TRIANGLES_SLUGS = Object.keys(CHSL_TRIANGLES_NOTES);
