import type { SubtopicNote } from "@/app/notes/_types";
import { AIS6_AN_WORDS_NOTE } from "./words";
import { AIS6_AN_LETTERS_NOTE } from "./letters";
import { AIS6_AN_NUMBERS_NOTE } from "./numbers";
import { AIS6_AN_FIGURES_NOTE } from "./figures";

export { AIS6_ANALOGY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-6-intelligence/analogy/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais6-an-` here and `ais6an-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-6/analogy.ts). Order matches `subtopicOrder`.
 */
export const AIS6_ANALOGY_NOTES: Record<string, SubtopicNote> = {
  "ais6-an-words": AIS6_AN_WORDS_NOTE,
  "ais6-an-letters": AIS6_AN_LETTERS_NOTE,
  "ais6-an-numbers": AIS6_AN_NUMBERS_NOTE,
  "ais6-an-figures": AIS6_AN_FIGURES_NOTE,
};

export const AIS6_ANALOGY_SLUGS = Object.keys(AIS6_ANALOGY_NOTES);
