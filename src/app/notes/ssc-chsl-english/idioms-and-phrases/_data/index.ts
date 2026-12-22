import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_EID_WORK_NOTE } from "./work";
import { CHSL_EID_TROUBLE_NOTE } from "./trouble";
import { CHSL_EID_PEOPLE_NOTE } from "./people";

export { CHSL_IDIOMS_AND_PHRASES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-english/idioms-and-phrases/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-eid-` here and `chsleid-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/idioms-and-phrases.ts). Order matches `subtopicOrder`.
 */
export const CHSL_IDIOMS_AND_PHRASES_NOTES: Record<string, SubtopicNote> = {
  "chsl-eid-work": CHSL_EID_WORK_NOTE,
  "chsl-eid-trouble": CHSL_EID_TROUBLE_NOTE,
  "chsl-eid-people": CHSL_EID_PEOPLE_NOTE,
};

export const CHSL_IDIOMS_AND_PHRASES_SLUGS = Object.keys(CHSL_IDIOMS_AND_PHRASES_NOTES);
