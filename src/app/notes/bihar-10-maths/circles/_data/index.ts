import type { SubtopicNote } from "@/app/notes/_types";
import { BT_MA_CI_CHORDS_NOTE } from "./chords";
import { BT_MA_CI_ARC_NOTE } from "./arc";
import { BT_MA_CI_CYCLIC_NOTE } from "./cyclic";
import { BT_MA_CI_TANGENT_NOTE } from "./tangent";
import { BT_MA_CI_EXTERNAL_NOTE } from "./external";

export { BT_MA_CI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-maths/circles/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btm-ci-` here and `btmci-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_MA_CI_NOTES: Record<string, SubtopicNote> = {
  "btm-ci-chords": BT_MA_CI_CHORDS_NOTE,
  "btm-ci-arc": BT_MA_CI_ARC_NOTE,
  "btm-ci-cyclic": BT_MA_CI_CYCLIC_NOTE,
  "btm-ci-tangent": BT_MA_CI_TANGENT_NOTE,
  "btm-ci-external": BT_MA_CI_EXTERNAL_NOTE,
};

export const BT_MA_CI_SLUGS = Object.keys(BT_MA_CI_NOTES);
