import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_FLO_OPTICS_NOTE } from "./optics";

export { RRU_LIGHT_OPTICS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-physics/light-optics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-flo-` here and `rruflo-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/light-optics.ts). Order matches `subtopicOrder`.
 */
export const RRU_LIGHT_OPTICS_NOTES: Record<string, SubtopicNote> = {
  "rru-flo-optics": RRU_FLO_OPTICS_NOTE,
};

export const RRU_LIGHT_OPTICS_SLUGS = Object.keys(RRU_LIGHT_OPTICS_NOTES);
