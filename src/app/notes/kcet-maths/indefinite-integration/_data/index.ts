import type { SubtopicNote } from "@/app/notes/_types";
import { KCM_II_SUBSTITUTION_NOTE } from "./substitution";
import { KCM_II_FORMS_NOTE } from "./forms";

export { KCM_II_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-maths/indefinite-integration/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcm-ii-` here and `kcmii-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCM_II_NOTES: Record<string, SubtopicNote> = {
  "kcm-ii-substitution": KCM_II_SUBSTITUTION_NOTE,
  "kcm-ii-forms": KCM_II_FORMS_NOTE,
};

export const KCM_II_SLUGS = Object.keys(KCM_II_NOTES);
