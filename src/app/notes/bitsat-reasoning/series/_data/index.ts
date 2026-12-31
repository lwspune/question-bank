import type { SubtopicNote } from "@/app/notes/_types";
import { BITR_SE_LETTERS_NOTE } from "./letters";
import { BITR_SE_NUMBERS_NOTE } from "./numbers";

export { BITR_SE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-reasoning/series/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitr-se-` here, `bitrse-` on concepts.
 */
export const BITR_SE_NOTES: Record<string, SubtopicNote> = {
  "bitr-se-letters": BITR_SE_LETTERS_NOTE,
  "bitr-se-numbers": BITR_SE_NUMBERS_NOTE,
};

export const BITR_SE_SLUGS = Object.keys(BITR_SE_NOTES);
