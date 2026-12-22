import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SS_PP_NEED_NOTE } from "./need";
import { BT_SS_PP_SYSTEMS_NOTE } from "./systems";
import { BT_SS_PP_NATIONAL_NOTE } from "./national";
import { BT_SS_PP_STATE_NOTE } from "./state";
import { BT_SS_PP_REFORM_NOTE } from "./reform";

export { BT_SS_PP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-social-science/political-parties/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btx-pp-` here and `btxpp-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SS_PP_NOTES: Record<string, SubtopicNote> = {
  "btx-pp-need": BT_SS_PP_NEED_NOTE,
  "btx-pp-systems": BT_SS_PP_SYSTEMS_NOTE,
  "btx-pp-national": BT_SS_PP_NATIONAL_NOTE,
  "btx-pp-state": BT_SS_PP_STATE_NOTE,
  "btx-pp-reform": BT_SS_PP_REFORM_NOTE,
};

export const BT_SS_PP_SLUGS = Object.keys(BT_SS_PP_NOTES);
