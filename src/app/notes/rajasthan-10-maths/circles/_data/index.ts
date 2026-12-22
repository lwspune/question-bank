import type { SubtopicNote } from "@/app/notes/_types";
import { RT_MA_CI_CHORDS_NOTE } from "./chords";
import { RT_MA_CI_TANGENT_NOTE } from "./tangent";
import { RT_MA_CI_EXTERNAL_NOTE } from "./external-point";

export { RT_MA_CI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-maths/circles/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rtm-ci-` here and `rtmci-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_MA_CI_NOTES: Record<string, SubtopicNote> = {
  "rtm-ci-chords": RT_MA_CI_CHORDS_NOTE,
  "rtm-ci-tangent": RT_MA_CI_TANGENT_NOTE,
  "rtm-ci-external-point": RT_MA_CI_EXTERNAL_NOTE,
};

export const RT_MA_CI_SLUGS = Object.keys(RT_MA_CI_NOTES);
