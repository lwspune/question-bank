import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_BEE_ENVIRONMENT_NOTE } from "./environment";

export { RRU_ECOLOGY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-biology/ecology/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-bee-` here and `rrubee-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/ecology.ts). Order matches `subtopicOrder`.
 */
export const RRU_ECOLOGY_NOTES: Record<string, SubtopicNote> = {
  "rru-bee-environment": RRU_BEE_ENVIRONMENT_NOTE,
};

export const RRU_ECOLOGY_SLUGS = Object.keys(RRU_ECOLOGY_NOTES);
