import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_SBA_AUTHORS_NOTE } from "./authors";

export { CHSL_BOOKS_AND_AUTHORS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-static-gk/books-and-authors/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-sba-` here and `chslsba-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/books-and-authors.ts). Order matches `subtopicOrder`.
 */
export const CHSL_BOOKS_AND_AUTHORS_NOTES: Record<string, SubtopicNote> = {
  "chsl-sba-authors": CHSL_SBA_AUTHORS_NOTE,
};

export const CHSL_BOOKS_AND_AUTHORS_SLUGS = Object.keys(CHSL_BOOKS_AND_AUTHORS_NOTES);
