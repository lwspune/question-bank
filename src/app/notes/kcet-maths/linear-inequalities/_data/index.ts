import type { SubtopicNote } from "@/app/notes/_types";
import { KCM_LI_LINEAR_NOTE } from "./linear";

export { KCM_LI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-maths/linear-inequalities/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcm-li-` here and `kcmli-` on concept slugs.
 *
 * 1 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCM_LI_NOTES: Record<string, SubtopicNote> = {
  "kcm-li-linear": KCM_LI_LINEAR_NOTE,
};

export const KCM_LI_SLUGS = Object.keys(KCM_LI_NOTES);
