import type { SubtopicNote } from "@/app/notes/_types";
import { KCM_DI_EVALUATE_NOTE } from "./evaluate";
import { KCM_DI_PROPERTIES_NOTE } from "./properties";

export { KCM_DI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-maths/definite-integration/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcm-di-` here and `kcmdi-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCM_DI_NOTES: Record<string, SubtopicNote> = {
  "kcm-di-evaluate": KCM_DI_EVALUATE_NOTE,
  "kcm-di-properties": KCM_DI_PROPERTIES_NOTE,
};

export const KCM_DI_SLUGS = Object.keys(KCM_DI_NOTES);
