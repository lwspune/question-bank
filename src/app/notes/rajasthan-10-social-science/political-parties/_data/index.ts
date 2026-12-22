import type { SubtopicNote } from "@/app/notes/_types";
import { RT_SS_PP_NEED_NOTE } from "./need";
import { RT_SS_PP_SYSTEMS_NOTE } from "./systems";
import { RT_SS_PP_NATIONAL_NOTE } from "./national";
import { RT_SS_PP_CHALLENGES_NOTE } from "./challenges";
import { RT_SS_PP_REFORM_NOTE } from "./reform";

export { RT_SS_PP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-social-science/political-parties/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rtx-pp-` here and `rtxpp-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_SS_PP_NOTES: Record<string, SubtopicNote> = {
  "rtx-pp-need": RT_SS_PP_NEED_NOTE,
  "rtx-pp-systems": RT_SS_PP_SYSTEMS_NOTE,
  "rtx-pp-national": RT_SS_PP_NATIONAL_NOTE,
  "rtx-pp-challenges": RT_SS_PP_CHALLENGES_NOTE,
  "rtx-pp-reform": RT_SS_PP_REFORM_NOTE,
};

export const RT_SS_PP_SLUGS = Object.keys(RT_SS_PP_NOTES);
