import type { SubtopicNote } from "@/app/notes/_types";
import { BITR_AR_PUZZLES_NOTE } from "./puzzles";

export { BITR_AR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-reasoning/arithmetic-and-symbols/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitr-ar-` here, `bitrar-` on concepts.
 */
export const BITR_AR_NOTES: Record<string, SubtopicNote> = {
  "bitr-ar-puzzles": BITR_AR_PUZZLES_NOTE,
};

export const BITR_AR_SLUGS = Object.keys(BITR_AR_NOTES);
