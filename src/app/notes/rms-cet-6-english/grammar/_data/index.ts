import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_GR_NOUNS_NOTE } from "./nouns";
import { RMS6_GR_VERBS_NOTE } from "./verbs";
import { RMS6_GR_ARTICLES_NOTE } from "./articles";
import { RMS6_GR_PREPOSITIONS_NOTE } from "./prepositions";
import { RMS6_GR_SENTENCES_NOTE } from "./sentences";

export { RMS6_GRAMMAR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-english/grammar/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-gr-` here and `rms6gr-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/grammar.ts). Order matches `subtopicOrder`.
 */
export const RMS6_GRAMMAR_NOTES: Record<string, SubtopicNote> = {
  "rms6-gr-nouns": RMS6_GR_NOUNS_NOTE,
  "rms6-gr-verbs": RMS6_GR_VERBS_NOTE,
  "rms6-gr-articles": RMS6_GR_ARTICLES_NOTE,
  "rms6-gr-prepositions": RMS6_GR_PREPOSITIONS_NOTE,
  "rms6-gr-sentences": RMS6_GR_SENTENCES_NOTE,
};

export const RMS6_GRAMMAR_SLUGS = Object.keys(RMS6_GRAMMAR_NOTES);
