import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_M3_FLAT_NOTE } from "./flat";
import { RRB_M3_CONES_NOTE } from "./cones";
import { RRB_M3_SPHERES_NOTE } from "./spheres";
import { RRB_M3_RECAST_NOTE } from "./recast";

export { RRB_MENSURATION_3D_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-maths/mensuration-3d/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-m3-` here and `rrbm3-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/mensuration-3d.ts). Order matches `subtopicOrder`.
 */
export const RRB_MENSURATION_3D_NOTES: Record<string, SubtopicNote> = {
  "rrb-m3-flat": RRB_M3_FLAT_NOTE,
  "rrb-m3-cones": RRB_M3_CONES_NOTE,
  "rrb-m3-spheres": RRB_M3_SPHERES_NOTE,
  "rrb-m3-recast": RRB_M3_RECAST_NOTE,
};

export const RRB_MENSURATION_3D_SLUGS = Object.keys(RRB_MENSURATION_3D_NOTES);
