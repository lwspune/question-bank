import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_SBA_BOOKS_NOTE } from "./books";

export { RRU_BOOKS_AND_AUTHORS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-static-gk/books-and-authors/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-sba-` here and `rrusba-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/books-and-authors.ts). Order matches `subtopicOrder`.
 */
export const RRU_BOOKS_AND_AUTHORS_NOTES: Record<string, SubtopicNote> = {
  "rru-sba-books": RRU_SBA_BOOKS_NOTE,
};

export const RRU_BOOKS_AND_AUTHORS_SLUGS = Object.keys(RRU_BOOKS_AND_AUTHORS_NOTES);
