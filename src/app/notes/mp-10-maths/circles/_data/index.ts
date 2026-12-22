import type { SubtopicNote } from "@/app/notes/_types";
import { MT_MA_CI_TANGENT_NOTE } from "./tangent";
import { MT_MA_CI_EXTERNAL_NOTE } from "./external-point";

export { MT_MA_CI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-maths/circles/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mtm-ci-` here and `mtmci-` on concept slugs.
 *
 * 2 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_MA_CI_NOTES: Record<string, SubtopicNote> = {
  "mtm-ci-tangent": MT_MA_CI_TANGENT_NOTE,
  "mtm-ci-external-point": MT_MA_CI_EXTERNAL_NOTE,
};

export const MT_MA_CI_SLUGS = Object.keys(MT_MA_CI_NOTES);
