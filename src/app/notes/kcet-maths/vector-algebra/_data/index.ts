import type { SubtopicNote } from "@/app/notes/_types";
import { KCM_VA_DOT_NOTE } from "./dot";
import { KCM_VA_CROSS_NOTE } from "./cross";

export { KCM_VA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-maths/vector-algebra/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcm-va-` here and `kcmva-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCM_VA_NOTES: Record<string, SubtopicNote> = {
  "kcm-va-dot": KCM_VA_DOT_NOTE,
  "kcm-va-cross": KCM_VA_CROSS_NOTE,
};

export const KCM_VA_SLUGS = Object.keys(KCM_VA_NOTES);
