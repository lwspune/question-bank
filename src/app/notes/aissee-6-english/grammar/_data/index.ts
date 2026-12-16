import type { SubtopicNote } from "@/app/notes/_types";
import { AIS6_GR_NOUNS_NOTE } from "./nouns";
import { AIS6_GR_TENSES_NOTE } from "./tenses";
import { AIS6_GR_ARTICLES_NOTE } from "./articles";
import { AIS6_GR_PREPOSITIONS_NOTE } from "./prepositions";
import { AIS6_GR_TAGS_NOTE } from "./tags";

export { AIS6_GRAMMAR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-6-english/grammar/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais6-gr-` here and `ais6gr-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-6/grammar.ts). Order matches `subtopicOrder`.
 */
export const AIS6_GRAMMAR_NOTES: Record<string, SubtopicNote> = {
  "ais6-gr-nouns": AIS6_GR_NOUNS_NOTE,
  "ais6-gr-tenses": AIS6_GR_TENSES_NOTE,
  "ais6-gr-articles": AIS6_GR_ARTICLES_NOTE,
  "ais6-gr-prepositions": AIS6_GR_PREPOSITIONS_NOTE,
  "ais6-gr-tags": AIS6_GR_TAGS_NOTE,
};

export const AIS6_GRAMMAR_SLUGS = Object.keys(AIS6_GRAMMAR_NOTES);
