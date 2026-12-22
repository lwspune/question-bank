import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_M2_QUADS_NOTE } from "./quads";
import { RRU_M2_TRICIRCLE_NOTE } from "./tricircle";

export { RRU_MENSURATION_2D_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-maths/mensuration-2d/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-m2-` here and `rrum2-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/mensuration-2d.ts). Order matches `subtopicOrder`.
 */
export const RRU_MENSURATION_2D_NOTES: Record<string, SubtopicNote> = {
  "rru-m2-quads": RRU_M2_QUADS_NOTE,
  "rru-m2-tricircle": RRU_M2_TRICIRCLE_NOTE,
};

export const RRU_MENSURATION_2D_SLUGS = Object.keys(RRU_MENSURATION_2D_NOTES);
