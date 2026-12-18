import type { SubtopicNote } from "@/app/notes/_types";
import { UT_MA_CI_TANGENT_NOTE } from "./tangent";
import { UT_MA_CI_NUMBER_NOTE } from "./number-of-tangents";

export { UT_MA_CI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-10-maths/circles/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `utm-ci-` here and `utmci-` on concept slugs.
 *
 * 2 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UT_MA_CI_NOTES: Record<string, SubtopicNote> = {
  "utm-ci-tangent": UT_MA_CI_TANGENT_NOTE,
  "utm-ci-number-of-tangents": UT_MA_CI_NUMBER_NOTE,
};

export const UT_MA_CI_SLUGS = Object.keys(UT_MA_CI_NOTES);
