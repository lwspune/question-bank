import type { SubtopicNote } from "@/app/notes/_types";
import { KT_MA_CI_TANGENT_NOTE } from "./tangent";
import { KT_MA_CI_EXTERNAL_NOTE } from "./external";

export { KT_MA_CI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-maths/circles/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ktm-ci-` here and `ktmci-` on concept slugs.
 *
 * 2 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_MA_CI_NOTES: Record<string, SubtopicNote> = {
  "ktm-ci-tangent": KT_MA_CI_TANGENT_NOTE,
  "ktm-ci-external": KT_MA_CI_EXTERNAL_NOTE,
};

export const KT_MA_CI_SLUGS = Object.keys(KT_MA_CI_NOTES);
