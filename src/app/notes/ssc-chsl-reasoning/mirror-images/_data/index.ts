import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_RMI_LETTERS_NOTE } from "./letters";
import { CHSL_RMI_FIGURES_NOTE } from "./figures";

export { CHSL_MIRROR_IMAGES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-reasoning/mirror-images/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-rmi-` here and `chslrmi-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/mirror-images.ts). Order matches `subtopicOrder`.
 */
export const CHSL_MIRROR_IMAGES_NOTES: Record<string, SubtopicNote> = {
  "chsl-rmi-letters": CHSL_RMI_LETTERS_NOTE,
  "chsl-rmi-figures": CHSL_RMI_FIGURES_NOTE,
};

export const CHSL_MIRROR_IMAGES_SLUGS = Object.keys(CHSL_MIRROR_IMAGES_NOTES);
