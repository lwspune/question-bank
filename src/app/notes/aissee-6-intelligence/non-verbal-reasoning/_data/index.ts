import type { SubtopicNote } from "@/app/notes/_types";
import { AIS6_NV_MIRROR_NOTE } from "./mirror";
import { AIS6_NV_EMBEDDED_NOTE } from "./embedded";
import { AIS6_NV_GRIDS_NOTE } from "./grids";

export { AIS6_NON_VERBAL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-6-intelligence/non-verbal-reasoning/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais6-nv-` here and `ais6nv-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-6/non-verbal-reasoning.ts). Order matches `subtopicOrder`.
 */
export const AIS6_NON_VERBAL_NOTES: Record<string, SubtopicNote> = {
  "ais6-nv-mirror": AIS6_NV_MIRROR_NOTE,
  "ais6-nv-embedded": AIS6_NV_EMBEDDED_NOTE,
  "ais6-nv-grids": AIS6_NV_GRIDS_NOTE,
};

export const AIS6_NON_VERBAL_SLUGS = Object.keys(AIS6_NON_VERBAL_NOTES);
