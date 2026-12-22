import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_HD_SINGLE_NOTE } from "./single";
import { RRU_HD_PAIR_NOTE } from "./pair";

export { RRU_HEIGHTS_DISTANCES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-maths/heights-distances/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-hd-` here and `rruhd-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/heights-distances.ts). Order matches `subtopicOrder`.
 */
export const RRU_HEIGHTS_DISTANCES_NOTES: Record<string, SubtopicNote> = {
  "rru-hd-single": RRU_HD_SINGLE_NOTE,
  "rru-hd-pair": RRU_HD_PAIR_NOTE,
};

export const RRU_HEIGHTS_DISTANCES_SLUGS = Object.keys(RRU_HEIGHTS_DISTANCES_NOTES);
