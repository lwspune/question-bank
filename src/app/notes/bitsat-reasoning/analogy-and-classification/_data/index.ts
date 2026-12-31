import type { SubtopicNote } from "@/app/notes/_types";
import { BITR_AN_ANALOGY_NOTE } from "./analogy";
import { BITR_AN_ODD_ONE_NOTE } from "./odd-one";

export { BITR_AN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-reasoning/analogy-and-classification/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitr-an-` here, `bitran-` on concepts.
 */
export const BITR_AN_NOTES: Record<string, SubtopicNote> = {
  "bitr-an-analogy": BITR_AN_ANALOGY_NOTE,
  "bitr-an-odd-one": BITR_AN_ODD_ONE_NOTE,
};

export const BITR_AN_SLUGS = Object.keys(BITR_AN_NOTES);
