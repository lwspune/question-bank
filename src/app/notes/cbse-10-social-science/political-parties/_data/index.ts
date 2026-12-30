import type { SubtopicNote } from "@/app/notes/_types";
import { CT_SS_PP_NEED_NOTE } from "./need";
import { CT_SS_PP_SYSTEMS_NOTE } from "./systems";
import { CT_SS_PP_NATIONAL_NOTE } from "./national";
import { CT_SS_PP_STATE_NOTE } from "./state";
import { CT_SS_PP_CHALLENGES_NOTE } from "./challenges";
import { CT_SS_PP_REFORM_NOTE } from "./reform";

export { CT_SS_PP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-social-science/political-parties/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `ctx-pp-` here and `ctxpp-` on concept slugs.
 *
 * 6 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_SS_PP_NOTES: Record<string, SubtopicNote> = {
  "ctx-pp-need": CT_SS_PP_NEED_NOTE,
  "ctx-pp-systems": CT_SS_PP_SYSTEMS_NOTE,
  "ctx-pp-national": CT_SS_PP_NATIONAL_NOTE,
  "ctx-pp-state": CT_SS_PP_STATE_NOTE,
  "ctx-pp-challenges": CT_SS_PP_CHALLENGES_NOTE,
  "ctx-pp-reform": CT_SS_PP_REFORM_NOTE,
};

export const CT_SS_PP_SLUGS = Object.keys(CT_SS_PP_NOTES);
