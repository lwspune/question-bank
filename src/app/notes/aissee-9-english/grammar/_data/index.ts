import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_GR_PARTS_NOTE } from "./parts";
import { AIS9_GR_ARTICLES_NOTE } from "./articles";
import { AIS9_GR_JOINING_NOTE } from "./joining";
import { AIS9_GR_TENSES_NOTE } from "./tenses";
import { AIS9_GR_AGREEMENT_NOTE } from "./agreement";
import { AIS9_GR_VOICE_NOTE } from "./voice";

export { AIS9_GRAMMAR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-english/grammar/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-gr-` here and `ais9gr-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/grammar.ts). Order matches `subtopicOrder`.
 */
export const AIS9_GRAMMAR_NOTES: Record<string, SubtopicNote> = {
  "ais9-gr-parts": AIS9_GR_PARTS_NOTE,
  "ais9-gr-articles": AIS9_GR_ARTICLES_NOTE,
  "ais9-gr-joining": AIS9_GR_JOINING_NOTE,
  "ais9-gr-tenses": AIS9_GR_TENSES_NOTE,
  "ais9-gr-agreement": AIS9_GR_AGREEMENT_NOTE,
  "ais9-gr-voice": AIS9_GR_VOICE_NOTE,
};

export const AIS9_GRAMMAR_SLUGS = Object.keys(AIS9_GRAMMAR_NOTES);
