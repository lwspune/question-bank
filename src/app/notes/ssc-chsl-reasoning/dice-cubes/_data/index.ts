import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_RDC_OPPOSITE_NOTE } from "./opposite";

export { CHSL_DICE_CUBES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-reasoning/dice-cubes/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-rdc-` here and `chslrdc-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/dice-cubes.ts). Order matches `subtopicOrder`.
 */
export const CHSL_DICE_CUBES_NOTES: Record<string, SubtopicNote> = {
  "chsl-rdc-opposite": CHSL_RDC_OPPOSITE_NOTE,
};

export const CHSL_DICE_CUBES_SLUGS = Object.keys(CHSL_DICE_CUBES_NOTES);
