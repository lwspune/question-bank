import type { SubtopicNote } from "@/app/notes/_types";
import { MT_SS_PP_NEED_NOTE } from "./need";
import { MT_SS_PP_SYSTEMS_NOTE } from "./systems";
import { MT_SS_PP_CHALLENGES_NOTE } from "./challenges";
import { MT_SS_PP_REFORM_NOTE } from "./reform";

export { MT_SS_PP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-social-science/political-parties/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mtx-pp-` here and `mtxpp-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_SS_PP_NOTES: Record<string, SubtopicNote> = {
  "mtx-pp-need": MT_SS_PP_NEED_NOTE,
  "mtx-pp-systems": MT_SS_PP_SYSTEMS_NOTE,
  "mtx-pp-challenges": MT_SS_PP_CHALLENGES_NOTE,
  "mtx-pp-reform": MT_SS_PP_REFORM_NOTE,
};

export const MT_SS_PP_SLUGS = Object.keys(MT_SS_PP_NOTES);
