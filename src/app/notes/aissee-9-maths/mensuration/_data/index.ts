import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_ME_RECT_NOTE } from "./rect";
import { AIS9_ME_SHAPES_NOTE } from "./shapes";
import { AIS9_ME_SOLIDS_NOTE } from "./solids";
import { AIS9_ME_CUBOID_NOTE } from "./cuboid";
import { AIS9_ME_SURFACE_NOTE } from "./surface";
import { AIS9_ME_ROUND_NOTE } from "./round";

export { AIS9_MAMENSURATION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-maths/mensuration/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-me-` here and `ais9me-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/mensuration.ts). Order matches `subtopicOrder`.
 */
export const AIS9_MAMENSURATION_NOTES: Record<string, SubtopicNote> = {
  "ais9-me-rect": AIS9_ME_RECT_NOTE,
  "ais9-me-shapes": AIS9_ME_SHAPES_NOTE,
  "ais9-me-solids": AIS9_ME_SOLIDS_NOTE,
  "ais9-me-cuboid": AIS9_ME_CUBOID_NOTE,
  "ais9-me-surface": AIS9_ME_SURFACE_NOTE,
  "ais9-me-round": AIS9_ME_ROUND_NOTE,
};

export const AIS9_MAMENSURATION_SLUGS = Object.keys(AIS9_MAMENSURATION_NOTES);
