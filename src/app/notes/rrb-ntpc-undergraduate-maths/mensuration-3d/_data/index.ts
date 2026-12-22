import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_M3_PRISMS_NOTE } from "./prisms";
import { RRU_M3_SPHERES_NOTE } from "./spheres";
import { RRU_M3_RECASTING_NOTE } from "./recasting";

export { RRU_MENSURATION_3D_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-maths/mensuration-3d/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-m3-` here and `rrum3-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/mensuration-3d.ts). Order matches `subtopicOrder`.
 */
export const RRU_MENSURATION_3D_NOTES: Record<string, SubtopicNote> = {
  "rru-m3-prisms": RRU_M3_PRISMS_NOTE,
  "rru-m3-spheres": RRU_M3_SPHERES_NOTE,
  "rru-m3-recasting": RRU_M3_RECASTING_NOTE,
};

export const RRU_MENSURATION_3D_SLUGS = Object.keys(RRU_MENSURATION_3D_NOTES);
