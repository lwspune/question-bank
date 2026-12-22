import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_EGR_SENTENCE_NOTE } from "./sentence";
import { CHSL_EGR_VOICE_NOTE } from "./voice";
import { CHSL_EGR_SPEECH_NOTE } from "./speech";
import { CHSL_EGR_PREP_NOTE } from "./prep";

export { CHSL_GRAMMAR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-english/grammar/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-egr-` here and `chslegr-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/grammar.ts). Order matches `subtopicOrder`.
 */
export const CHSL_GRAMMAR_NOTES: Record<string, SubtopicNote> = {
  "chsl-egr-sentence": CHSL_EGR_SENTENCE_NOTE,
  "chsl-egr-voice": CHSL_EGR_VOICE_NOTE,
  "chsl-egr-speech": CHSL_EGR_SPEECH_NOTE,
  "chsl-egr-prep": CHSL_EGR_PREP_NOTE,
};

export const CHSL_GRAMMAR_SLUGS = Object.keys(CHSL_GRAMMAR_NOTES);
