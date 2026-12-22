import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_BEE_ECOSYSTEMS_NOTE } from "./ecosystems";

export { RRB_ECOLOGY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-biology/ecology/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-bee-` here and `rrbbee-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/ecology.ts). Order matches `subtopicOrder`.
 */
export const RRB_ECOLOGY_NOTES: Record<string, SubtopicNote> = {
  "rrb-bee-ecosystems": RRB_BEE_ECOSYSTEMS_NOTE,
};

export const RRB_ECOLOGY_SLUGS = Object.keys(RRB_ECOLOGY_NOTES);
