import type { SubtopicNote } from "@/app/notes/_types";
import { BITM_AI_UNDER_NOTE } from "./under";
import { BITM_AI_BETWEEN_NOTE } from "./between";

export { BITM_AI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-maths/application-of-integrals/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitm-ai-` here, `bitmai-` on concepts.
 */
export const BITM_AI_NOTES: Record<string, SubtopicNote> = {
  "bitm-ai-under": BITM_AI_UNDER_NOTE,
  "bitm-ai-between": BITM_AI_BETWEEN_NOTE,
};

export const BITM_AI_SLUGS = Object.keys(BITM_AI_NOTES);
