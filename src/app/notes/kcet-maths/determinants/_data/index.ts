import type { SubtopicNote } from "@/app/notes/_types";
import { KCM_DT_EVALUATE_NOTE } from "./evaluate";
import { KCM_DT_PROPERTIES_NOTE } from "./properties";
import { KCM_DT_APPLICATIONS_NOTE } from "./applications";

export { KCM_DT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-maths/determinants/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcm-dt-` here and `kcmdt-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCM_DT_NOTES: Record<string, SubtopicNote> = {
  "kcm-dt-evaluate": KCM_DT_EVALUATE_NOTE,
  "kcm-dt-properties": KCM_DT_PROPERTIES_NOTE,
  "kcm-dt-applications": KCM_DT_APPLICATIONS_NOTE,
};

export const KCM_DT_SLUGS = Object.keys(KCM_DT_NOTES);
