import type { SubtopicNote } from "@/app/notes/_types";
import { KCM_AI_UNDER_NOTE } from "./under";
import { KCM_AI_BETWEEN_NOTE } from "./between";

export { KCM_AI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-maths/application-of-integrals/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcm-ai-` here and `kcmai-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCM_AI_NOTES: Record<string, SubtopicNote> = {
  "kcm-ai-under": KCM_AI_UNDER_NOTE,
  "kcm-ai-between": KCM_AI_BETWEEN_NOTE,
};

export const KCM_AI_SLUGS = Object.keys(KCM_AI_NOTES);
