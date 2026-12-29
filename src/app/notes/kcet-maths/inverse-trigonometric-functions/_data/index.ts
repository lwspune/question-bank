import type { SubtopicNote } from "@/app/notes/_types";
import { KCM_IT_RANGES_NOTE } from "./ranges";
import { KCM_IT_PROPERTIES_NOTE } from "./properties";

export { KCM_IT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-maths/inverse-trigonometric-functions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcm-it-` here and `kcmit-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCM_IT_NOTES: Record<string, SubtopicNote> = {
  "kcm-it-ranges": KCM_IT_RANGES_NOTE,
  "kcm-it-properties": KCM_IT_PROPERTIES_NOTE,
};

export const KCM_IT_SLUGS = Object.keys(KCM_IT_NOTES);
