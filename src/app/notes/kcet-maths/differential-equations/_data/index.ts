import type { SubtopicNote } from "@/app/notes/_types";
import { KCM_DE_FORM_NOTE } from "./form";
import { KCM_DE_SOLVE_NOTE } from "./solve";

export { KCM_DE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-maths/differential-equations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcm-de-` here and `kcmde-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCM_DE_NOTES: Record<string, SubtopicNote> = {
  "kcm-de-form": KCM_DE_FORM_NOTE,
  "kcm-de-solve": KCM_DE_SOLVE_NOTE,
};

export const KCM_DE_SLUGS = Object.keys(KCM_DE_NOTES);
