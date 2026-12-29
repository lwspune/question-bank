import type { SubtopicNote } from "@/app/notes/_types";
import { KCM_SE_SUBSETS_NOTE } from "./subsets";
import { KCM_SE_OPERATIONS_NOTE } from "./operations";

export { KCM_SE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-maths/sets/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcm-se-` here and `kcmse-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCM_SE_NOTES: Record<string, SubtopicNote> = {
  "kcm-se-subsets": KCM_SE_SUBSETS_NOTE,
  "kcm-se-operations": KCM_SE_OPERATIONS_NOTE,
};

export const KCM_SE_SLUGS = Object.keys(KCM_SE_NOTES);
