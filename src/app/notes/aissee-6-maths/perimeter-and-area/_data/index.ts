import type { SubtopicNote } from "@/app/notes/_types";
import { AIS6_PA_PERIMETER_NOTE } from "./perimeter";
import { AIS6_PA_AREA_NOTE } from "./area";

export { AIS6_PERIMETER_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-6-maths/perimeter-and-area/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais6-pa-` here and `ais6pa-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-6/perimeter-and-area.ts). Order matches `subtopicOrder`.
 */
export const AIS6_PERIMETER_NOTES: Record<string, SubtopicNote> = {
  "ais6-pa-perimeter": AIS6_PA_PERIMETER_NOTE,
  "ais6-pa-area": AIS6_PA_AREA_NOTE,
};

export const AIS6_PERIMETER_SLUGS = Object.keys(AIS6_PERIMETER_NOTES);
