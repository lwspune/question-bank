import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_M3_CUBOIDS_NOTE } from "./cuboids";
import { CHSL_M3_PRISMS_NOTE } from "./prisms";
import { CHSL_M3_ROUND_NOTE } from "./round";
import { CHSL_M3_SCALING_NOTE } from "./scaling";
import { CHSL_M3_RECASTING_NOTE } from "./recasting";

export { CHSL_MENSURATION_3D_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-maths/mensuration-3d/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-m3-` here and `chslm3-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/mensuration-3d.ts). Order matches `subtopicOrder`.
 */
export const CHSL_MENSURATION_3D_NOTES: Record<string, SubtopicNote> = {
  "chsl-m3-cuboids": CHSL_M3_CUBOIDS_NOTE,
  "chsl-m3-prisms": CHSL_M3_PRISMS_NOTE,
  "chsl-m3-round": CHSL_M3_ROUND_NOTE,
  "chsl-m3-scaling": CHSL_M3_SCALING_NOTE,
  "chsl-m3-recasting": CHSL_M3_RECASTING_NOTE,
};

export const CHSL_MENSURATION_3D_SLUGS = Object.keys(CHSL_MENSURATION_3D_NOTES);
