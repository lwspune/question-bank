import type { SubtopicNote } from "@/app/notes/_types";
import { KEM_AI_UNDER_NOTE } from "./under";
import { KEM_AI_BETWEEN_NOTE } from "./between";

export { KEM_AI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-maths/application-of-integrals/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kem-ai-` here and `kemai-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEM_AI_NOTES: Record<string, SubtopicNote> = {
  "kem-ai-under": KEM_AI_UNDER_NOTE,
  "kem-ai-between": KEM_AI_BETWEEN_NOTE,
};

export const KEM_AI_SLUGS = Object.keys(KEM_AI_NOTES);
