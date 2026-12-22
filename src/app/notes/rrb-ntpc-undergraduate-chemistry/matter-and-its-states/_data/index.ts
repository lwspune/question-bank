import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_MI_MATTER_NOTE } from "./matter";

export { RRU_MATTER_AND_ITS_STATES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-chemistry/matter-and-its-states/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-mi-` here and `rrumi-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/matter-and-its-states.ts). Order matches `subtopicOrder`.
 */
export const RRU_MATTER_AND_ITS_STATES_NOTES: Record<string, SubtopicNote> = {
  "rru-mi-matter": RRU_MI_MATTER_NOTE,
};

export const RRU_MATTER_AND_ITS_STATES_SLUGS = Object.keys(RRU_MATTER_AND_ITS_STATES_NOTES);
