import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_FLO_LIGHT_NOTE } from "./light";

export { RRB_LIGHT_OPTICS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-physics/light-optics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-flo-` here and `rrbflo-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/light-optics.ts). Order matches `subtopicOrder`.
 */
export const RRB_LIGHT_OPTICS_NOTES: Record<string, SubtopicNote> = {
  "rrb-flo-light": RRB_FLO_LIGHT_NOTE,
};

export const RRB_LIGHT_OPTICS_SLUGS = Object.keys(RRB_LIGHT_OPTICS_NOTES);
