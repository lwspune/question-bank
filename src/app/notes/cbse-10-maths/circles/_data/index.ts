import type { SubtopicNote } from "@/app/notes/_types";
import { CT_MA_CI_TANGENT_NOTE } from "./tangent";
import { CT_MA_CI_EXTERNAL_NOTE } from "./external";

export { CT_MA_CI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-maths/circles/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ctm-ci-` here and `ctmci-` on concept slugs.
 *
 * 2 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_MA_CI_NOTES: Record<string, SubtopicNote> = {
  "ctm-ci-tangent": CT_MA_CI_TANGENT_NOTE,
  "ctm-ci-external": CT_MA_CI_EXTERNAL_NOTE,
};

export const CT_MA_CI_SLUGS = Object.keys(CT_MA_CI_NOTES);
