import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_GR_SPEECH_NOTE } from "./speech";
import { RMS9_GR_USAGE_NOTE } from "./usage";

export { RMS9_GRAMMAR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-english/grammar/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-gr-` here and `rms9gr-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/english-grammar.ts). Order matches `subtopicOrder`.
 */
export const RMS9_GRAMMAR_NOTES: Record<string, SubtopicNote> = {
  "rms9-gr-speech": RMS9_GR_SPEECH_NOTE,
  "rms9-gr-usage": RMS9_GR_USAGE_NOTE,
};

export const RMS9_GRAMMAR_SLUGS = Object.keys(RMS9_GRAMMAR_NOTES);
