import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_FAS_UNIVERSE_NOTE } from "./universe";

export { CHSL_ASTRONOMY_SPACE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-physics/astronomy-space/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-fas-` here and `chslfas-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/astronomy-space.ts). Order matches `subtopicOrder`.
 */
export const CHSL_ASTRONOMY_SPACE_NOTES: Record<string, SubtopicNote> = {
  "chsl-fas-universe": CHSL_FAS_UNIVERSE_NOTE,
};

export const CHSL_ASTRONOMY_SPACE_SLUGS = Object.keys(CHSL_ASTRONOMY_SPACE_NOTES);
