import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_AN_WORDS_NOTE } from "./words";
import { AIS9_AN_LETTERS_NOTE } from "./letters";
import { AIS9_AN_NUMBERS_NOTE } from "./numbers";
import { AIS9_AN_FIGURES_NOTE } from "./figures";

export { AIS9_INANALOGY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-intelligence/analogy/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-an-` here and `ais9an-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/analogy.ts). Order matches `subtopicOrder`.
 */
export const AIS9_INANALOGY_NOTES: Record<string, SubtopicNote> = {
  "ais9-an-words": AIS9_AN_WORDS_NOTE,
  "ais9-an-letters": AIS9_AN_LETTERS_NOTE,
  "ais9-an-numbers": AIS9_AN_NUMBERS_NOTE,
  "ais9-an-figures": AIS9_AN_FIGURES_NOTE,
};

export const AIS9_INANALOGY_SLUGS = Object.keys(AIS9_INANALOGY_NOTES);
